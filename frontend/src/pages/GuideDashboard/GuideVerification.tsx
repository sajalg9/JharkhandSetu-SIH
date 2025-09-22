import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Upload, Eye, CheckCircle } from "lucide-react";

// Mock VerificationService (replace with real API calls later)
const VerificationService = {
  uploadDocument: async (file: File, documentType: RequiredDocument) => {
    return new Promise<UploadResult>((resolve) => {
      setTimeout(() => {
        resolve({
          id: Date.now(),
          name: file.name,
          url: URL.createObjectURL(file),
          type: documentType.id,
          typeName: documentType.name,
          isRequired: documentType.required,
        });
      }, 1000);
    });
  },
};

// ------------------- TYPES -------------------
interface RequiredDocument {
  id: string;
  name: string;
  required: boolean;
}

interface UploadResult {
  id: number;
  name: string;
  url: string;
  type: string;
  typeName: string;
  isRequired: boolean;
}

interface Document extends UploadResult {}

// ------------------- COMPONENT -------------------
export default function GuideVerification() {
  const [documents, setDocuments] = useState<Document[]>([]);

  // Example required documents
  const requiredDocuments: RequiredDocument[] = [
    { id: "passport", name: "Passport", required: true },
    { id: "license", name: "Driver License", required: true },
    { id: "idCard", name: "ID Card", required: false },
  ];

  // ------------------- HANDLERS -------------------
  const handleFileUpload = async (
    event: React.ChangeEvent<HTMLInputElement>,
    documentType: RequiredDocument
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      const uploadResult = await VerificationService.uploadDocument(file, documentType);

      const newDocument: Document = {
        ...uploadResult,
      };

      setDocuments((prev) => {
        const filtered = prev.filter((doc) => doc.type !== documentType.id);
        return [...filtered, newDocument];
      });
    } catch (error) {
      console.error("Upload failed:", error);
    }
  };

  const handleSubmit = () => {
    console.log("Submitting documents:", documents);
    alert("Documents submitted successfully ✅");
  };

  // ------------------- VALIDATION -------------------
  const allRequiredUploaded = requiredDocuments
    .filter((doc) => doc.required)
    .every((reqDoc) => documents.some((doc) => doc.type === reqDoc.id));

  // ------------------- UI -------------------
  return (
    <div className="p-6 bg-white border-x-0">
        <center><h1 className="text-4xl font-bold mb-4">Guide Verification</h1></center>
      

      <div className="space-y-4">
        {requiredDocuments.map((docType) => {
          const uploadedDoc = documents.find((d) => d.type === docType.id);

          return (
            <div
              key={docType.id}
              className="flex items-center justify-between border p-3 rounded"
            >
              <span>
                {docType.name}{" "}
                {docType.required && <span className="text-red-500">*</span>}
              </span>

              <div className="flex items-center gap-2">
                <input
                  type="file"
                  id={`upload-${docType.id}`}
                  className="hidden"
                  onChange={(e) => handleFileUpload(e, docType)}
                />
                <label htmlFor={`upload-${docType.id}`}>
                  <Button asChild size="sm">
                    <span className="flex items-center gap-1">
                      <Upload size={16} /> Upload
                    </span>
                  </Button>
                </label>

                {uploadedDoc && (
                  <a
                    href={uploadedDoc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button size="sm" variant="secondary">
                      <Eye size={16} /> View
                    </Button>
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* ✅ Common Submit Button */}
      <div className="mt-6">
        <Button
          className="w-full"
          onClick={handleSubmit}
          disabled={!allRequiredUploaded}
        >
          <CheckCircle size={18} className="mr-2" />
          Submit All Documents
        </Button>
        {!allRequiredUploaded && (
          <p className="text-sm text-red-500 mt-2">
            Please upload all required documents before submitting.
          </p>
        )}
      </div>
    </div>
  );
}
