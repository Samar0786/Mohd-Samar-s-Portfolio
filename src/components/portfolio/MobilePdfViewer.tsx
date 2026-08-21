"use client";

import { useState, useEffect } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";
import "react-pdf/dist/esm/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

export function MobilePdfViewer({ file }: { file: string }) {
  const [numPages, setNumPages] = useState<number>(0);
  const [containerWidth, setContainerWidth] = useState<number>(350);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const updateWidth = () => {
      setContainerWidth(Math.min(window.innerWidth - 64, 600));
    };
    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  if (!isClient) {
    return (
      <div className="flex items-center justify-center p-8">
        <p className="text-sm text-muted-foreground">Loading resume preview...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-2">
      <Document
        file={file}
        onLoadSuccess={({ numPages: n }) => setNumPages(n)}
        loading={
          <div className="flex items-center justify-center p-8">
            <p className="text-sm text-muted-foreground">Loading resume...</p>
          </div>
        }
        error={
          <div className="flex flex-col items-center gap-4 p-8">
            <p className="text-center text-sm text-muted-foreground">
              Could not load preview.
            </p>
            <a
              href={file}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-primary px-4 py-2 text-sm font-medium text-primary transition-opacity hover:opacity-80"
            >
              Open Resume
            </a>
          </div>
        }
      >
        {Array.from(new Array(numPages), (_, index) => (
          <Page
            key={`page_${index + 1}`}
            pageNumber={index + 1}
            width={containerWidth}
            className="mb-2"
          />
        ))}
      </Document>
    </div>
  );
}
