import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import SignatureCanvas from "react-signature-canvas";
import { FileText, Download, PenTool } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

interface ContractData {
  id: number;
  propertyTitle: string;
  propertyAddress: string;
  landlordName: string;
  landlordEmail: string;
  tenantName: string;
  tenantEmail: string;
  startDate: string;
  endDate: string;
  monthlyRent: number;
  deposit: number;
  contractData: any;
  ownerSignature?: string;
  tenantSignature?: string;
  status: string;
}

interface ContractGeneratorProps {
  contract: ContractData;
  userRole: 'owner' | 'tenant';
  onSign: (signatureData: string) => void;
}

export default function ContractGenerator({ contract, userRole, onSign }: ContractGeneratorProps) {
  const [signatureCanvas, setSignatureCanvas] = useState<SignatureCanvas | null>(null);
  const [showSignatureCanvas, setShowSignatureCanvas] = useState(false);
  const { toast } = useToast();

  const canSign = () => {
    if (userRole === 'owner' && !contract.ownerSignature) return true;
    if (userRole === 'tenant' && contract.ownerSignature && !contract.tenantSignature) return true;
    return false;
  };

  const handleSign = () => {
    if (!signatureCanvas || signatureCanvas.isEmpty()) {
      toast({
        title: "Signature requise",
        description: "Veuillez signer avant de valider",
        variant: "destructive",
      });
      return;
    }

    const signatureData = signatureCanvas.toDataURL();
    onSign(signatureData);
    setShowSignatureCanvas(false);
    
    toast({
      title: "Signature enregistrée",
      description: "Votre signature a été ajoutée au contrat",
    });
  };

  const clearSignature = () => {
    if (signatureCanvas) {
      signatureCanvas.clear();
    }
  };

  const generatePDF = async () => {
    const contractElement = document.getElementById('contract-content');
    if (!contractElement) return;

    try {
      const canvas = await html2canvas(contractElement);
      const imgData = canvas.toDataURL('image/png');
      
      const pdf = new jsPDF();
      const imgWidth = 210;
      const pageHeight = 295;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      
      let position = 0;
      
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
      
      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }
      
      pdf.save(`contrat-${contract.id}.pdf`);
      
      toast({
        title: "PDF généré",
        description: "Le contrat a été téléchargé",
      });
    } catch (error) {
      toast({
        title: "Erreur",
        description: "Impossible de générer le PDF",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Contract Document */}
      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <FileText className="h-5 w-5" />
            <span>Contrat de Location</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div id="contract-content" className="space-y-6 p-4 bg-white text-black rounded-lg">
            <div className="text-center">
              <h2 className="text-xl font-bold mb-4">CONTRAT DE LOCATION</h2>
              <p className="text-sm">Pour un {contract.contractData?.propertyType || 'appartement'} {contract.contractData?.furnished ? 'meublé' : 'non meublé'}</p>
            </div>

            <div className="space-y-4">
              <h3 className="font-bold">ENTRE LES SOUSSIGNÉS :</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold">LE BAILLEUR :</h4>
                  <p>M./Mme {contract.landlordName}</p>
                  <p>Email: {contract.landlordEmail}</p>
                </div>
                
                <div>
                  <h4 className="font-semibold">LE PRENEUR :</h4>
                  <p>M./Mme {contract.tenantName}</p>
                  <p>Email: {contract.tenantEmail}</p>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-semibold">IL A ETE CONVENU CE QUI SUIT :</h4>
                <p>Le bailleur loue au preneur : <strong>{contract.propertyTitle}</strong></p>
                <p><strong>Adresse :</strong> {contract.propertyAddress}</p>
              </div>

              <div className="space-y-2">
                <h4 className="font-semibold">DURÉE ET CONDITIONS :</h4>
                <p>Le bail est fait pour une durée déterminée du <strong>{new Date(contract.startDate).toLocaleDateString('fr-FR')}</strong> au <strong>{new Date(contract.endDate).toLocaleDateString('fr-FR')}</strong></p>
                <p>Le loyer s'élève à <strong>{contract.monthlyRent}€</strong> par mois</p>
                <p>Dépôt de garantie : <strong>{contract.deposit}€</strong></p>
              </div>

              <div className="space-y-2">
                <h4 className="font-semibold">OBLIGATIONS DU PRENEUR :</h4>
                <ul className="list-disc list-inside space-y-1 text-sm">
                  <li>Payer le loyer au premier du mois</li>
                  <li>Maintenir les locaux en bon état</li>
                  <li>Respecter le règlement de copropriété</li>
                  <li>Souscrire une assurance habitation</li>
                  <li>Ne pas sous-louer sans autorisation écrite</li>
                </ul>
              </div>

              <div className="space-y-2">
                <h4 className="font-semibold">CLAUSES SPÉCIALES :</h4>
                <p className="text-sm">
                  À défaut de paiement à son échéance d'un seul terme de loyer, 
                  la présente location sera résiliée de plein droit deux mois après 
                  un commandement de payer demeuré sans effet.
                </p>
              </div>

              {/* Signatures Section */}
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="text-center">
                  <h4 className="font-semibold mb-4">LE BAILLEUR</h4>
                  {contract.ownerSignature ? (
                    <div className="border border-gray-300 p-4 rounded">
                      <img src={contract.ownerSignature} alt="Signature propriétaire" className="max-h-20 mx-auto" />
                      <p className="text-xs mt-2">Signé électroniquement</p>
                    </div>
                  ) : (
                    <div className="border border-gray-300 p-4 rounded h-24 flex items-center justify-center">
                      <p className="text-sm text-gray-500">En attente de signature</p>
                    </div>
                  )}
                  <p className="text-xs mt-2">(lu et approuvé)</p>
                </div>

                <div className="text-center">
                  <h4 className="font-semibold mb-4">LE PRENEUR</h4>
                  {contract.tenantSignature ? (
                    <div className="border border-gray-300 p-4 rounded">
                      <img src={contract.tenantSignature} alt="Signature locataire" className="max-h-20 mx-auto" />
                      <p className="text-xs mt-2">Signé électroniquement</p>
                    </div>
                  ) : (
                    <div className="border border-gray-300 p-4 rounded h-24 flex items-center justify-center">
                      <p className="text-sm text-gray-500">En attente de signature</p>
                    </div>
                  )}
                  <p className="text-xs mt-2">(lu et approuvé)</p>
                </div>
              </div>

              <div className="text-center text-sm mt-6">
                <p>Fait en trois exemplaires le {new Date().toLocaleDateString('fr-FR')}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Signature Section */}
      {canSign() && (
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <PenTool className="h-5 w-5" />
              <span>Signature électronique</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {!showSignatureCanvas ? (
              <Button onClick={() => setShowSignatureCanvas(true)} className="w-full">
                Signer le contrat
              </Button>
            ) : (
              <div className="space-y-4">
                <div className="border border-gray-300 rounded">
                  <SignatureCanvas
                    ref={(ref) => setSignatureCanvas(ref)}
                    canvasProps={{
                      width: 500,
                      height: 200,
                      className: 'signature-canvas w-full'
                    }}
                  />
                </div>
                <div className="flex space-x-2">
                  <Button onClick={handleSign} variant="default">
                    Valider la signature
                  </Button>
                  <Button onClick={clearSignature} variant="outline">
                    Effacer
                  </Button>
                  <Button onClick={() => setShowSignatureCanvas(false)} variant="ghost">
                    Annuler
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Actions */}
      <div className="flex justify-center space-x-4">
        <Button onClick={generatePDF} variant="outline" className="flex items-center space-x-2">
          <Download className="h-4 w-4" />
          <span>Télécharger PDF</span>
        </Button>
      </div>

      {/* Contract Status */}
      <Card className="glass-card">
        <CardContent className="pt-6">
          <div className="text-center">
            <h3 className="font-semibold mb-2">Statut du contrat</h3>
            <div className="flex justify-center space-x-4 text-sm">
              <div className={`px-3 py-1 rounded ${contract.ownerSignature ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'}`}>
                Propriétaire: {contract.ownerSignature ? 'Signé ✓' : 'En attente'}  
              </div>
              <div className={`px-3 py-1 rounded ${contract.tenantSignature ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'}`}>
                Locataire: {contract.tenantSignature ? 'Signé ✓' : 'En attente'}
              </div>
            </div>
            {contract.status === 'fully_signed' && (
              <p className="text-green-600 font-semibold mt-2">🎉 Contrat entièrement signé et actif!</p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}