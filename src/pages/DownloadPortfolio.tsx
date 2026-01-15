import { useEffect } from 'react';
import { generatePortfolioPDF } from '@/utils/generatePortfolioPDF';
import { useNavigate } from 'react-router-dom';

const DownloadPortfolio = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Generate and download PDF
    generatePortfolioPDF();
    
    // Redirect back to portfolio after download starts
    setTimeout(() => {
      navigate('/portfolio');
    }, 1000);
  }, [navigate]);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
        <p className="text-xl text-foreground">Generating your portfolio PDF...</p>
        <p className="text-muted-foreground mt-2">Your download will start automatically.</p>
      </div>
    </div>
  );
};

export default DownloadPortfolio;
