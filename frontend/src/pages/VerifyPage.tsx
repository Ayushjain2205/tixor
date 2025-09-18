import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  CheckCircle,
  XCircle,
  AlertTriangle,
  ArrowLeft,
  Camera,
} from "lucide-react";
import { BrowserMultiFormatReader } from "@zxing/library";

interface VerificationResult {
  ticketId: string;
  eventName: string;
  holderName: string;
  status: "valid" | "invalid" | "used" | "expired";
  message: string;
  timestamp: string;
}

const VerifyPage: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [verificationResult, setVerificationResult] =
    useState<VerificationResult | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [scanned, setScanned] = useState(false);
  const readerRef = useRef<BrowserMultiFormatReader | null>(null);
  const isProcessingRef = useRef(false);

  // Initialize QR scanner on component mount
  useEffect(() => {
    const initScanner = async () => {
      try {
        const reader = new BrowserMultiFormatReader();
        readerRef.current = reader;

        // Get available video devices
        const videoInputDevices = await reader.listVideoInputDevices();

        if (videoInputDevices.length === 0) {
          setError("No camera found. Please ensure your device has a camera.");
          return;
        }

        // Use the back camera if available (usually the last one in the list)
        const selectedDeviceId =
          videoInputDevices[videoInputDevices.length - 1].deviceId;

        // Start continuous scanning
        reader.decodeFromInputVideoDeviceContinuously(
          selectedDeviceId,
          videoRef.current!,
          (result, error) => {
            if (result && !isProcessingRef.current) {
              isProcessingRef.current = true;
              setScanned(true);
              setIsScanning(false);
              handleQRScan(result.getText());
            }
            if (error && !error.message.includes("No MultiFormat Readers")) {
              console.log("QR Code error:", error);
            }
          }
        );

        setIsScanning(true);
      } catch (err) {
        console.error("Scanner initialization error:", err);
        setError("Failed to initialize camera. Please check permissions.");
      }
    };

    // Add a small delay to ensure the video element is ready
    const timer = setTimeout(() => {
      initScanner();
    }, 100);

    return () => {
      clearTimeout(timer);
      if (readerRef.current) {
        try {
          readerRef.current.reset();
        } catch (err) {
          console.log("Error stopping scanner:", err);
        }
      }
    };
  }, []);

  // Mock verification function - in real app, this would call your backend
  const verifyTicket = async (qrData: string): Promise<VerificationResult> => {
    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Mock verification logic
    const ticketId = qrData.split("|")[0] || qrData;
    const isValidTicket = ticketId.length > 5; // Simple validation

    if (!isValidTicket) {
      return {
        ticketId,
        eventName: "Unknown Event",
        holderName: "Unknown",
        status: "invalid",
        message: "Invalid QR code format",
        timestamp: new Date().toLocaleString(),
      };
    }

    // Mock different scenarios
    const scenarios = [
      {
        status: "valid" as const,
        eventName: "Tech Conference 2024",
        holderName: "John Doe",
        message: "Ticket is valid and ready for entry",
      },
      {
        status: "used" as const,
        eventName: "Music Festival 2024",
        holderName: "Jane Smith",
        message: "Ticket has already been used",
      },
      {
        status: "expired" as const,
        eventName: "Art Exhibition 2024",
        holderName: "Bob Johnson",
        message: "Ticket has expired",
      },
    ];

    const randomScenario =
      scenarios[Math.floor(Math.random() * scenarios.length)];

    return {
      ticketId,
      ...randomScenario,
      timestamp: new Date().toLocaleString(),
    };
  };

  const handleQRScan = useCallback(async (qrData: string) => {
    setIsVerifying(true);

    try {
      const result = await verifyTicket(qrData);
      setVerificationResult(result);
    } catch (error) {
      setVerificationResult({
        ticketId: qrData,
        eventName: "Unknown Event",
        holderName: "Unknown",
        status: "invalid",
        message: "Verification failed. Please try again.",
        timestamp: new Date().toLocaleString(),
      });
    } finally {
      setIsVerifying(false);
    }
  }, []);

  const handleScanAgain = () => {
    setVerificationResult(null);
    setScanned(false);
    setError(null);
    setIsVerifying(false);
    isProcessingRef.current = false;
    setIsScanning(true);

    // Stop current scanning
    if (readerRef.current) {
      try {
        readerRef.current.reset();
      } catch (err) {
        console.log("Error stopping scanner:", err);
      }
    }

    // Restart scanning with a small delay
    setTimeout(() => {
      if (readerRef.current && videoRef.current) {
        try {
          readerRef.current.decodeFromInputVideoDeviceContinuously(
            undefined, // Use default device
            videoRef.current,
            (result, error) => {
              if (result && !isProcessingRef.current) {
                isProcessingRef.current = true;
                setScanned(true);
                setIsScanning(false);
                handleQRScan(result.getText());
              }
              if (error && !error.message.includes("No MultiFormat Readers")) {
                console.log("QR Code error:", error);
              }
            }
          );
        } catch (err) {
          console.error("Scanner restart error:", err);
          setError("Failed to restart camera. Please refresh the page.");
        }
      }
    }, 100);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "valid":
        return <CheckCircle className="w-8 h-8 text-green-500" />;
      case "used":
        return <XCircle className="w-8 h-8 text-orange-500" />;
      case "expired":
        return <XCircle className="w-8 h-8 text-red-500" />;
      default:
        return <AlertTriangle className="w-8 h-8 text-red-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "valid":
        return "bg-green-50 border-green-200 text-green-800";
      case "used":
        return "bg-orange-50 border-orange-200 text-orange-800";
      case "expired":
        return "bg-red-50 border-red-200 text-red-800";
      default:
        return "bg-red-50 border-red-200 text-red-800";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "valid":
        return "VALID TICKET";
      case "used":
        return "ALREADY USED";
      case "expired":
        return "EXPIRED";
      default:
        return "INVALID";
    }
  };

  // Show error state if there's a critical error
  if (error && error.includes("Failed to initialize")) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 pt-16 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-xl border-4 border-red-500 p-8 text-center max-w-md">
          <div className="text-red-500 mb-4">
            <AlertTriangle className="w-16 h-16 mx-auto" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4 font-playful">
            Camera Error
          </h2>
          <p className="text-gray-600 mb-6 font-comic">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="bg-gradient-to-r from-pink-400 to-purple-500 border-3 border-gray-800 rounded-full px-6 py-3 font-bold text-white hover:from-pink-500 hover:to-purple-600 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 font-playful"
          >
            Refresh Page
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 pt-16">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-md border-b border-gray-200 px-4 py-4">
        <div className="flex items-center space-x-3">
          <button
            onClick={() => window.history.back()}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <h1 className="text-xl font-bold text-gray-900 font-playful">
            🎫 Ticket Verification
          </h1>
        </div>
      </div>

      <div className="p-4">
        {/* Camera View - Only show when not showing results */}
        {!verificationResult && (
          <div className="bg-white rounded-3xl shadow-xl border-4 border-gray-800 overflow-hidden mb-6">
            <div className="relative aspect-square bg-black">
              <video
                ref={videoRef}
                className="w-full h-full object-cover"
                playsInline
                muted
              />

              {/* Overlay */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-64 h-64 border-4 border-white rounded-2xl relative">
                  {/* Corner indicators */}
                  <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-white rounded-tl-2xl"></div>
                  <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-white rounded-tr-2xl"></div>
                  <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-white rounded-bl-2xl"></div>
                  <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-white rounded-br-2xl"></div>
                </div>
              </div>

              {/* Status indicators */}
              {isScanning && !scanned && !isVerifying && (
                <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-black/50 text-white px-4 py-2 rounded-full text-sm flex items-center space-x-2 font-playful">
                  <Camera className="w-4 h-4 animate-pulse" />
                  <span>Scanning QR Code...</span>
                </div>
              )}

              {isVerifying && (
                <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-blue-500 text-white px-4 py-2 rounded-full text-sm flex items-center space-x-2 font-playful">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Verifying...</span>
                </div>
              )}

              {scanned && !isVerifying && (
                <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-4 py-2 rounded-full text-sm flex items-center space-x-2 font-playful">
                  <CheckCircle className="w-4 h-4" />
                  <span>QR Code Detected!</span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="bg-white rounded-3xl shadow-xl border-4 border-red-500 p-6 mb-6">
            <div className="flex items-center space-x-3 text-red-600 mb-3">
              <AlertTriangle className="w-6 h-6" />
              <span className="font-bold font-playful text-lg">
                Camera Error
              </span>
            </div>
            <p className="text-gray-600 mb-4 font-comic">{error}</p>
            <button
              onClick={handleScanAgain}
              className="w-full bg-gradient-to-r from-pink-400 to-purple-500 border-3 border-gray-800 rounded-full px-6 py-3 font-bold text-white hover:from-pink-500 hover:to-purple-600 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center space-x-2 font-playful"
            >
              <Camera className="w-5 h-5" />
              <span>Try Again</span>
            </button>
          </div>
        )}

        {/* Loading State - Show while verifying */}
        {isVerifying && (
          <div className="bg-white rounded-3xl shadow-xl border-4 border-gray-800 p-8 text-center mb-6">
            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2 font-playful">
              Verifying Ticket...
            </h2>
            <p className="text-gray-600 font-comic">
              Please wait while we verify the ticket details
            </p>
          </div>
        )}

        {/* Verification Result */}
        {verificationResult && (
          <div className="space-y-4">
            {/* Status Card */}
            <div
              className={`bg-white rounded-3xl shadow-xl border-4 p-6 ${getStatusColor(
                verificationResult.status
              )}`}
            >
              <div className="flex items-center justify-center mb-4">
                {getStatusIcon(verificationResult.status)}
              </div>
              <div className="text-center">
                <h3 className="text-3xl font-bold mb-2 font-playful">
                  {getStatusText(verificationResult.status)}
                </h3>
                <p className="text-sm opacity-80 font-comic">
                  {verificationResult.message}
                </p>
              </div>
            </div>

            {/* Ticket Details */}
            <div className="bg-white rounded-3xl shadow-xl border-4 border-gray-800 p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4 font-playful">
                📋 Ticket Details
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center py-3 border-b-2 border-gray-100">
                  <span className="text-gray-600 font-bold font-comic">
                    Event
                  </span>
                  <span className="text-gray-900 font-bold font-playful">
                    {verificationResult.eventName}
                  </span>
                </div>
                <div className="flex justify-between items-center py-3 border-b-2 border-gray-100">
                  <span className="text-gray-600 font-bold font-comic">
                    Ticket Holder
                  </span>
                  <span className="text-gray-900 font-bold font-playful">
                    {verificationResult.holderName}
                  </span>
                </div>
                <div className="flex justify-between items-center py-3 border-b-2 border-gray-100">
                  <span className="text-gray-600 font-bold font-comic">
                    Ticket ID
                  </span>
                  <span className="text-gray-900 font-mono text-sm font-bold">
                    #{verificationResult.ticketId}
                  </span>
                </div>
                <div className="flex justify-between items-center py-3">
                  <span className="text-gray-600 font-bold font-comic">
                    Verified At
                  </span>
                  <span className="text-gray-900 text-sm font-bold">
                    {verificationResult.timestamp}
                  </span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-3">
              <button
                onClick={handleScanAgain}
                className="flex-1 bg-gradient-to-r from-pink-400 to-purple-500 border-3 border-gray-800 rounded-full px-6 py-3 font-bold text-white hover:from-pink-500 hover:to-purple-600 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center space-x-2 font-playful"
              >
                <Camera className="w-5 h-5" />
                <span>Scan Another</span>
              </button>
            </div>
          </div>
        )}

        {/* Instructions - only show when not showing results and not scanning */}
        {!verificationResult && !error && (
          <div className="bg-gradient-to-r from-blue-100 to-purple-100 rounded-3xl p-4 border-4 border-gray-800">
            <h3 className="font-bold text-gray-900 mb-2 font-playful">
              💡 How to verify tickets:
            </h3>
            <ul className="text-sm text-gray-700 space-y-1 font-comic">
              <li>• Position the QR code clearly within the camera frame</li>
              <li>• Ensure good lighting for better scanning</li>
              <li>• Hold the device steady while scanning</li>
              <li>• The verification result will show immediately</li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default VerifyPage;
