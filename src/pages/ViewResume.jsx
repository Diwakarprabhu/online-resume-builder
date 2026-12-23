import { useEffect, useState, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import ResumeTemplate from "../components/ResumeTemplate";
import "../styles/ViewResume.css";

function ViewResume() {
  const { id } = useParams();

  const resumeRef = useRef(null);

  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch Resume
  useEffect(() => {
    const fetchResume = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          `https://online-resume-builder-backend.onrender.com/api/resumes/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to fetch resume");
        }

        setResume(data.resume);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchResume();
  }, [id]);

  // Download Resume as PDF
  const handleDownloadPDF = async () => {
    const element = resumeRef.current;
    const options = {
      margin: 0,
      filename: `${resume.personal?.fullName || "Resume"}_Resume.pdf`,
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: {
        scale: 2,
        useCORS: true,
        letterRendering: true,
      },
      jsPDF: {
        unit: "mm",
        format: "a4",
        orientation: "portrait",
      },
    };

    if (!element) return;

    try {
      await document.fonts.ready;

      // Wait until all resume images are fully loaded
      const images = Array.from(element.querySelectorAll("img"));

      await Promise.all(
        images.map(async (img) => {
          if (!img.complete) {
            await new Promise((resolve) => {
              img.onload = resolve;
              img.onerror = resolve;
            });
          }

          if (img.decode) {
            await img.decode().catch(() => { });
          }
        })
      );

      // Get sidebar details before PDF capture
      const modernSidebar = element.querySelector(".modern-sidebar");

      let sidebarWidthPx = 0;
      let sidebarTopPx = 0;
      let sidebarBottomPx = 0;
      const sidebarColor = "#1e293b";

      // Step 1: Generate Canvas
      const canvas = await html2canvas(element, {
        scale: 3,
        useCORS: true,
        allowTaint: false,
        backgroundColor: "#ffffff",
        scrollX: 0,
        scrollY: 0,
        logging: false,
        width: element.scrollWidth,
        height: element.scrollHeight,
        windowWidth: element.scrollWidth,
        windowHeight: element.scrollHeight,

        onclone: (clonedDocument) => {
          const clonedElement = clonedDocument.querySelector(
            "[data-resume-capture]"
          );

          if (clonedElement) {
            clonedElement.style.width = "210mm";
            clonedElement.style.minHeight = "297mm";
            clonedElement.style.margin = "0 auto";
            clonedElement.style.transform = "none";
          }

          // Preserve profile photo dimensions and crop
          const photoSelectors = [
            ".modern-avatar img",
            ".elegant-avatar img",
            ".executive-avatar img",
            ".premium-avatar img",
          ];

          const profileImages =
            clonedDocument.querySelectorAll(photoSelectors.join(","));

          profileImages.forEach((img) => {
            const avatar = img.closest(".modern-avatar");

            if (!avatar) return;

            // Use the photo as the avatar background
            avatar.style.width = "150px";
            avatar.style.height = "150px";
            avatar.style.minWidth = "150px";
            avatar.style.minHeight = "150px";
            avatar.style.borderRadius = "50%";
            avatar.style.overflow = "hidden";
            avatar.style.padding = "0";

            avatar.style.backgroundImage = `url("${img.src}")`;
            avatar.style.backgroundSize = "cover";
            avatar.style.backgroundPosition = "center 35%";
            avatar.style.backgroundRepeat = "no-repeat";

            // Hide original image in cloned PDF capture
            img.style.opacity = "0";
          });
        },
      });

      // Calculate sidebar dimensions using captured canvas
      if (modernSidebar) {
        const elementRect = element.getBoundingClientRect();
        const sidebarRect = modernSidebar.getBoundingClientRect();

        const scaleX = canvas.width / elementRect.width;
        const scaleY = canvas.height / elementRect.height;

        sidebarWidthPx = Math.round(sidebarRect.width * scaleX);

        sidebarTopPx = Math.round(
          (sidebarRect.top - elementRect.top) * scaleY
        );

        sidebarBottomPx = Math.round(
          (sidebarRect.bottom - elementRect.top) * scaleY
        );
      }

      // Step 2: Find last content row
      const ctx = canvas.getContext("2d");

      const imageData = ctx.getImageData(
        0,
        0,
        canvas.width,
        canvas.height
      );

      let lastContentRow = 0;

      for (let y = canvas.height - 1; y >= 0; y--) {
        let hasContent = false;

        for (let x = 0; x < canvas.width; x += 4) {
          const index = (y * canvas.width + x) * 4;

          if (
            imageData.data[index] < 245 ||
            imageData.data[index + 1] < 245 ||
            imageData.data[index + 2] < 245
          ) {
            hasContent = true;
            break;
          }
        }

        if (hasContent) {
          lastContentRow = y;
          break;
        }
      }

      // Step 3: Crop unnecessary bottom space
      const finalCanvas = document.createElement("canvas");

      finalCanvas.width = canvas.width;
      finalCanvas.height = lastContentRow + 1;

      finalCanvas
        .getContext("2d")
        .drawImage(
          canvas,
          0,
          0,
          canvas.width,
          finalCanvas.height,
          0,
          0,
          canvas.width,
          finalCanvas.height
        );

      // Step 4: PDF Setup
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
        compress: true,
      });

      const pageWidth = 210;
      const pageHeight = 297;

      // Find a safe blank row before splitting PDF pages
      const findSafeCut = (startY, targetHeight, maxHeight) => {
        const imageData = finalCanvas
          .getContext("2d")
          .getImageData(
            0,
            0,
            finalCanvas.width,
            finalCanvas.height
          );

        const searchStart = Math.max(
          startY + Math.floor(targetHeight * 0.75),
          startY + 1
        );

        const searchEnd = Math.min(
          startY + targetHeight,
          finalCanvas.height - 1
        );

        const contentStartX = modernSidebar
          ? sidebarWidthPx + 10
          : 0;

        for (let y = searchEnd; y >= searchStart; y--) {
          let hasText = false;

          for (
            let x = contentStartX;
            x < finalCanvas.width;
            x += 3
          ) {
            const index = (y * finalCanvas.width + x) * 4;

            if (
              imageData.data[index] < 235 ||
              imageData.data[index + 1] < 235 ||
              imageData.data[index + 2] < 235
            ) {
              hasText = true;
              break;
            }
          }

          if (!hasText) {
            return y;
          }
        }

        return Math.min(
          startY + maxHeight,
          finalCanvas.height
        );
      };

      // Step 5: Split Canvas into A4 Pages
      const marginPx = Math.floor(
        (finalCanvas.width * 7.5) / pageWidth
      );

      const pagePixelHeight = Math.floor(
        (finalCanvas.width * pageHeight) / pageWidth
      );

      const availableContentHeight =
        pagePixelHeight - marginPx * 2;

      let position = 0;
      let pageNumber = 0;

      while (position < finalCanvas.height) {
        const remainingHeight =
          finalCanvas.height - position;

        let currentHeight;

        if (remainingHeight <= availableContentHeight) {
          currentHeight = remainingHeight;
        } else {
          const safeCut = findSafeCut(
            position,
            availableContentHeight,
            availableContentHeight
          );

          currentHeight = safeCut - position;

          // Safety fallback
          if (currentHeight <= 0) {
            currentHeight = availableContentHeight;
          }
        }

        // Create A4 page canvas
        const pageCanvas = document.createElement("canvas");

        pageCanvas.width = finalCanvas.width;
        pageCanvas.height = pagePixelHeight;

        const pageContext = pageCanvas.getContext("2d");

        // White background
        pageContext.fillStyle = "#ffffff";

        pageContext.fillRect(
          0,
          0,
          pageCanvas.width,
          pageCanvas.height
        );

        // Modern sidebar background
        if (modernSidebar) {
          pageContext.fillStyle = sidebarColor;

          pageContext.fillRect(
            0,
            0,
            sidebarWidthPx,
            pagePixelHeight
          );

          // Sidebar content
          const overlapStart = Math.max(
            position,
            sidebarTopPx
          );

          const overlapEnd = Math.min(
            position + currentHeight,
            sidebarBottomPx
          );

          if (overlapEnd > overlapStart) {
            const sourceHeight =
              overlapEnd - overlapStart;

            pageContext.drawImage(
              finalCanvas,
              0,
              overlapStart,
              sidebarWidthPx,
              sourceHeight,
              0,
              marginPx + overlapStart - position,
              sidebarWidthPx,
              sourceHeight
            );
          }

          // Main content
          pageContext.drawImage(
            finalCanvas,
            sidebarWidthPx,
            position,
            finalCanvas.width - sidebarWidthPx,
            currentHeight,
            sidebarWidthPx,
            marginPx,
            finalCanvas.width - sidebarWidthPx,
            currentHeight
          );
        } else {
          pageContext.drawImage(
            finalCanvas,
            0,
            position,
            finalCanvas.width,
            currentHeight,
            0,
            marginPx,
            finalCanvas.width,
            currentHeight
          );
        }

        // Add PDF page
        if (pageNumber > 0) {
          pdf.addPage("a4", "portrait");
        }

        pdf.addImage(
          pageCanvas.toDataURL("image/jpeg", 0.95),
          "JPEG",
          0,
          0,
          pageWidth,
          pageHeight,
          undefined,
          "FAST"
        );

        position += currentHeight;
        pageNumber++;
      }

      // Step 6: Download PDF
      pdf.save(
        `${resume.personal?.fullName || "Resume"}_Resume.pdf`
      );
    } catch (error) {
      console.error("PDF Download Error:", error);
      alert("Unable to download PDF!");
    }
  };

  // Loading
  if (loading) {
    return <h2>Loading Resume...</h2>;
  }

  // Error
  if (error) {
    return <h2>{error}</h2>;
  }

  // Resume Not Found
  if (!resume) {
    return <h2>Resume not found!</h2>;
  }

  return (
    <div
      style={{
        padding: "30px",
        maxWidth: "1100px",
        margin: "auto",
      }}
    >
      {/* Top Buttons */}
      <div className="view-resume-actions">
        <Link to="/my-resumes" className="back-resume-btn">
          ← Back to My Resumes
        </Link>

        <button
          onClick={handleDownloadPDF}
          className="download-pdf-btn"
        >
          ↓ Download PDF
        </button>
      </div>

      {/* Resume Content */}
      <div
        ref={resumeRef}
        data-resume-capture
        style={{
          width: "210mm",
          minHeight: "297mm",
          margin: "0 auto",
          background: "white",
        }}
      >
        <ResumeTemplate resume={resume} />
      </div>
    </div>
  );
}

export default ViewResume;