import { useState, useEffect } from 'react';
import { FileText, Download, Eye, Calendar, Image as ImageIcon } from 'lucide-react';
import api from '../api/axios';

export default function PatientDocumentsViewer({ patientId, appointmentId, doctorId }) {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [patientInfo, setPatientInfo] = useState(null);

  useEffect(() => {
    if (appointmentId) {
      loadDocuments();
    }
  }, [appointmentId]);

  const loadDocuments = async () => {
    try {
      const { data } = await api.get(`/documents/appointment/${appointmentId}`);
      setDocuments(data.documents || []);
      setPatientInfo(data.patient);
      setLoading(false);
    } catch (error) {
      console.error('Error loading documents:', error);
      setLoading(false);
    }
  };

  const handleViewDocument = async (doc) => {
    setSelectedDoc(doc);
    // Mark as viewed by doctor
    try {
      await api.post(`/documents/${doc._id}/view`, { doctorId });
    } catch (error) {
      console.error('Error marking document as viewed:', error);
    }
  };

  const getFileIcon = (fileType) => {
    if (fileType === 'application/pdf') {
      return <FileText className="w-8 h-8 text-red-500" />;
    }
    return <ImageIcon className="w-8 h-8 text-blue-500" />;
  };

  const getCategoryColor = (category) => {
    const colors = {
      'lab-report': 'bg-blue-100 text-blue-800 border-blue-200',
      'prescription': 'bg-green-100 text-green-800 border-green-200',
      'scan': 'bg-purple-100 text-purple-800 border-purple-200',
      'xray': 'bg-orange-100 text-orange-800 border-orange-200',
      'medical-history': 'bg-indigo-100 text-indigo-800 border-indigo-200',
      'other': 'bg-gray-100 text-gray-800 border-gray-200'
    };
    return colors[category] || colors.other;
  };

  if (loading) {
    return (
      <div className="glass-card p-6">
        <div className="flex items-center justify-center">
          <div className="spinner"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Patient Info */}
      {patientInfo && (
        <div className="glass-card p-4 bg-gradient-to-r from-ice-50 to-blue-50 dark:from-navy-800 dark:to-blue-900/30">
          <h4 className="font-semibold text-navy-800 dark:text-ice-100 mb-2">Patient Information</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <span className="text-navy-600 dark:text-navy-300">Name:</span>
              <p className="font-medium text-navy-800 dark:text-ice-100">{patientInfo.name}</p>
            </div>
            <div>
              <span className="text-navy-600 dark:text-navy-300">Age:</span>
              <p className="font-medium text-navy-800 dark:text-ice-100">{patientInfo.age} years</p>
            </div>
            <div>
              <span className="text-navy-600 dark:text-navy-300">Blood Group:</span>
              <p className="font-medium text-navy-800 dark:text-ice-100">{patientInfo.bloodGroup}</p>
            </div>
            <div>
              <span className="text-navy-600 dark:text-navy-300">Gender:</span>
              <p className="font-medium text-navy-800 dark:text-ice-100">{patientInfo.gender}</p>
            </div>
          </div>
        </div>
      )}

      {/* Documents List */}
      <div className="glass-card p-6">
        <h4 className="card-header">Patient Documents ({documents.length})</h4>
        
        {documents.length === 0 ? (
          <div className="text-center py-8">
            <FileText className="w-16 h-16 mx-auto mb-4 text-navy-400" />
            <p className="text-navy-600 dark:text-navy-300">No documents uploaded yet</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">
            {documents.map(doc => (
              <div
                key={doc._id}
                className="glass-card-hover p-4 cursor-pointer"
                onClick={() => handleViewDocument(doc)}
              >
                <div className="flex items-start gap-3">
                  {getFileIcon(doc.fileType)}
                  <div className="flex-1 min-w-0">
                    <h5 className="font-semibold text-navy-800 dark:text-ice-100 truncate">
                      {doc.fileName}
                    </h5>
                    <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium mt-1 border ${getCategoryColor(doc.category)}`}>
                      {doc.category.replace('-', ' ').toUpperCase()}
                    </span>
                    {doc.description && (
                      <p className="text-sm text-navy-600 dark:text-navy-300 mt-2">
                        {doc.description}
                      </p>
                    )}
                    <div className="flex items-center gap-2 mt-2 text-xs text-navy-500 dark:text-navy-400">
                      <Calendar className="w-3 h-3" />
                      {new Date(doc.uploadedAt).toLocaleDateString()}
                    </div>
                  </div>
                  <button className="icon-button">
                    <Eye className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Document Viewer Modal */}
      {selectedDoc && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="glass-card max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-navy-800 dark:text-ice-100">
                    {selectedDoc.fileName}
                  </h3>
                  <p className="text-sm text-navy-600 dark:text-navy-300 mt-1">
                    {selectedDoc.description}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedDoc(null)}
                  className="text-navy-500 hover:text-navy-700 dark:hover:text-navy-300 text-2xl"
                >
                  ×
                </button>
              </div>

              {/* Document Preview */}
              <div className="bg-navy-50 dark:bg-navy-900 rounded-lg p-4">
                {selectedDoc.fileType === 'application/pdf' ? (
                  <div className="text-center py-8">
                    <FileText className="w-16 h-16 mx-auto mb-4 text-red-500" />
                    <p className="text-navy-600 dark:text-navy-300 mb-4">PDF Document</p>
                    <a
                      href={selectedDoc.fileData}
                      download={selectedDoc.fileName}
                      className="glass-button inline-flex items-center gap-2"
                    >
                      <Download className="w-4 h-4" />
                      Download PDF
                    </a>
                  </div>
                ) : (
                  <img
                    src={selectedDoc.fileData}
                    alt={selectedDoc.fileName}
                    className="max-w-full h-auto rounded-lg"
                  />
                )}
              </div>

              <div className="mt-4 flex justify-end gap-2">
                <button
                  onClick={() => setSelectedDoc(null)}
                  className="glass-button-secondary"
                >
                  Close
                </button>
                <a
                  href={selectedDoc.fileData}
                  download={selectedDoc.fileName}
                  className="glass-button inline-flex items-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  Download
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
