'use client';

import { useState } from 'react';

export default function Home() {
  const [courtName, setCourtName] = useState('');
  const [complainant, setComplainant] = useState('');
  const [accused, setAccused] = useState('');
  const [caseDate, setCaseDate] = useState('');
  const [petitionText, setPetitionText] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [modalTitle, setModalTitle] = useState('');
  const [modalContent, setModalContent] = useState('');
  const [copyMessage, setCopyMessage] = useState(false);

  const showModalDialog = (title: string, message: string) => {
    setModalTitle(title);
    setModalContent(message);
    setShowModal(true);
  };

  const hideModal = () => {
    setShowModal(false);
  };

  const generatePetition = () => {
    if (!courtName.trim() || !complainant.trim() || !accused.trim() || !caseDate) {
      showModalDialog('Validation Error', 'Please fill in all the fields before generating the petition.');
      return;
    }

    const date = new Date(caseDate);
    const day = date.getDate();
    const month = date.toLocaleString('en-US', { month: 'long' });
    const year = date.getFullYear();

    const petition = `
IN THE COURT OF ${courtName.toUpperCase()}
                                   CC. No.                    of 20
							… ${complainant} / Petitioner 
								
          -Vs-			
								…${accused}/ Respondent 
 
      PETITION FILED UNDER SECTION 279 BNSS / 256 CRPC                              
The Petitioner above named humbly begs to submit as follows:
1. That the Petitioner is arrayed in the above case as complainant and due to the fact that he is out for some personal medical problems.
2. That the non appearance of the petitioner is neither willful not wanton but for the reasons stated above.
 It is therefore prayed that the Hon'ble court be pleased to condone the absence of the petitioner and permit his counsel to represent the above case and pass such further or other order as may be deemed fit and proper under circumstance of the case and render justice. 
         Dated at Chennai on this the ${day}th  day of  ${month}  ${year}
              Counsel for Petitioner 
IN THE COURT ${courtName.toUpperCase()}
	
                                                              C.C.No.                   of 20
         …${complainant}
								
-Vs-
						
								                	 
      …${accused}
						    	           
   PETITION FILED UNDER SECTION 279 BNSS/256 CRPC
		
                                                         M/s V.T.Narendirean Ms,802/1996
                                                            A.Selva Baarath Ms,1946/2023
    COUNSEL FOR PETITIONER 
             9566236214  
    `.trim();

    setPetitionText(petition);
  };

  const copyToClipboard = () => {
    if (petitionText) {
      // Create a textarea element to select and copy text
      const textArea = document.createElement('textarea');
      textArea.value = petitionText;
      document.body.appendChild(textArea);
      textArea.select();
      
      try {
        document.execCommand('copy');
        setCopyMessage(true);
        setTimeout(() => {
          setCopyMessage(false);
        }, 2000);
      } catch (err) {
        showModalDialog('Copy Error', 'Failed to copy the text to the clipboard.');
        console.error('Failed to copy text: ', err);
      } finally {
        document.body.removeChild(textArea);
      }
    } else {
      showModalDialog('No Content', 'Please generate the petition first before trying to copy.');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen p-4">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-4xl flex flex-col md:flex-row space-y-8 md:space-y-0 md:space-x-8">
        
        {/* Input Form */}
        <div className="flex-1 space-y-6">
          <h1 className="text-3xl font-bold text-gray-800">Generate a Petition</h1>
          <p className="text-gray-600">Enter the details below to generate a draft petition. The content is based on the provided format.</p>
          
          <div className="space-y-4">
            <div>
              <label htmlFor="courtName" className="block text-sm font-medium text-gray-700 mb-1">Court Name</label>
              <input 
                type="text" 
                id="courtName" 
                value={courtName}
                onChange={(e) => setCourtName(e.target.value)}
                placeholder="e.g., FTC V Metropolitan Magistrate Court at Chennai" 
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              />
            </div>
            <div>
              <label htmlFor="complainant" className="block text-sm font-medium text-gray-700 mb-1">Complainant / Petitioner Name</label>
              <input 
                type="text" 
                id="complainant" 
                value={complainant}
                onChange={(e) => setComplainant(e.target.value)}
                placeholder="e.g., John Doe" 
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              />
            </div>
            <div>
              <label htmlFor="accused" className="block text-sm font-medium text-gray-700 mb-1">Accused / Respondent Name</label>
              <input 
                type="text" 
                id="accused" 
                value={accused}
                onChange={(e) => setAccused(e.target.value)}
                placeholder="e.g., Jane Smith" 
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              />
            </div>
            <div>
              <label htmlFor="caseDate" className="block text-sm font-medium text-gray-700 mb-1">Date</label>
              <input 
                type="date" 
                id="caseDate" 
                value={caseDate}
                onChange={(e) => setCaseDate(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              />
            </div>
          </div>
          
          <button 
            onClick={generatePetition}
            className="w-full py-2 px-4 bg-blue-600 text-white font-semibold rounded-md shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200"
          >
            Generate Petition
          </button>
        </div>

        {/* Output and Actions */}
        <div className="flex-1 space-y-4">
          <h2 className="text-2xl font-semibold text-gray-800">Generated Petition</h2>
          <textarea 
            value={petitionText}
            readOnly
            className="w-full h-80 p-4 border border-gray-300 rounded-md bg-gray-50 text-gray-700 resize-none focus:outline-none" 
            placeholder="Your petition will appear here after you click 'Generate Petition'."
          />
          
          <div className="flex space-x-4">
            <button 
              onClick={copyToClipboard}
              className="flex-1 py-2 px-4 bg-green-500 text-white font-semibold rounded-md shadow-md hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-offset-2 transition-all duration-200"
            >
              Copy to Clipboard
            </button>
            {copyMessage && (
              <div className="flex-1 flex items-center justify-center p-2 rounded-md bg-green-100 text-green-700 text-sm font-medium">
                Copied!
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Custom Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3 text-center">
              <h3 className="text-lg leading-6 font-medium text-gray-900">{modalTitle}</h3>
              <div className="mt-2 px-7 py-3">
                <p className="text-sm text-gray-500">{modalContent}</p>
              </div>
              <div className="items-center px-4 py-3">
                <button 
                  onClick={hideModal}
                  className="px-4 py-2 bg-blue-500 text-white text-base font-medium rounded-md w-full shadow-sm hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  OK
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}