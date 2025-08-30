
import React, { useState, useCallback } from 'react';
import { BuyerDetails, InvoiceDetails, LineItem, AppSettings, FullInvoiceDetails } from './types';
import Header from './components/Header';
import InvoiceForm from './components/InvoiceForm';
import InvoicePreview from './components/InvoicePreview';
import SettingsPage from './components/SettingsPage';

// Initial buyer data, sorted alphabetically
const initialBuyers: BuyerDetails[] = [
    {
        id: '13',
        name: 'Crown Grip Pumps Pvt. Ltd.',
        address: 'Plot no 239, Village Azimgarh, Dist- Cheeka',
        gstin: '06AAECC3581D1ZY',
        stateName: 'Haryana',
        stateCode: '06',
        contact: '9814372332',
    },
    {
        id: '14',
        name: 'Deep Jyoti Enterprises',
        address: 'Old Shubham Hospital, Siwani Mandi',
        gstin: '06DIEPS0207L1Z9',
        stateName: 'Haryana',
        stateCode: '06',
        contact: '9812325823',
    },
    {
        id: '8',
        name: 'Girdhar Electric Company',
        address: '28 Shankar Nagar, opp Road VKIA, Jaipur',
        gstin: '08ANFPK0612G1ZF',
        stateName: 'Rajasthan',
        stateCode: '08',
        contact: '8890776177, 7222068620',
    },
    {
        id: '3',
        name: 'GOPAL SONS',
        address: 'Near RC Hotel, Hisar Road, SIRSA',
        gstin: '06AGJPG1812F1ZW',
        stateName: 'Haryana',
        stateCode: '06',
        contact: '9812119596',
    },
    {
        id: '16',
        name: 'Gurunanak Tubewell Store',
        address: 'Mandi, Opp Hemraj Kothi, Sirsa',
        gstin: '06ALJPC5273F1ZA',
        stateName: 'Haryana',
        stateCode: '06',
        contact: '9416136221',
    },
    {
        id: '18',
        name: 'Harsh Industries',
        address: 'Satrod Khurd, Hisar',
        gstin: '06BFLPK0737D1ZP',
        stateName: 'Haryana',
        stateCode: '06',
        contact: '',
    },
    {
        id: '22',
        name: 'Kripos Switchgear',
        address: 'PURHIRAN, PHAGWARA ROAD, HOSHIYARPUR-146111',
        gstin: '03CALPG9848M1Z3',
        stateName: 'PUNJAB',
        stateCode: '03',
        contact: '9592901118',
    },
    {
        id: '9',
        name: 'M.K. ELECTRIC SERVICE CENTER & PANEL MANUFACTRUR',
        address: '156-157 Vikas Nagar, Hisar',
        gstin: '06AQIPG6001D1ZH',
        stateName: 'Haryana',
        stateCode: '06',
        contact: '9253249307',
    },
    {
        id: '24',
        name: 'Maxx Industries',
        address: 'Barwala Bye Pass Road, Hansi-125033',
        gstin: '06CSWPS7456N1ZF',
        stateName: 'Haryana',
        stateCode: '06',
        contact: '',
    },
    {
        id: '23',
        name: 'Melcon Generators',
        address: 'Raikot Road, Near Railway Station, MalerKotla',
        gstin: '03ABPPY3105N1Z9',
        stateName: 'Punjab',
        stateCode: '03',
        contact: '',
    },
    {
        id: '4',
        name: 'Mittal Trading Company',
        address: 'Main Road, Siwani Mandi',
        gstin: '06BFQPK6794H1ZR',
        stateName: 'Haryana',
        stateCode: '06',
        contact: '9812325823',
    },
    {
        id: '21',
        name: 'New Vishwakarma Repairing works',
        address: 'Ding Road, Sirsa',
        gstin: '06HBJPS8503K1Z2',
        stateName: 'Haryana',
        stateCode: '06',
        contact: '',
    },
    {
        id: '2',
        name: 'Raj Electric Condenser Works (Regd.)',
        address: 'Gohana Road, Jind',
        gstin: '06AKXPM6279Q1ZT',
        stateName: 'Haryana',
        stateCode: '06',
        contact: '9416090348',
    },
    {
        id: '10',
        name: 'RAMAN BROTHERS',
        address: 'PURHIRAN, PHAGWARA ROAD, HOSHIYARPUR-146111',
        gstin: '03AABFR1460N1ZB',
        stateName: 'PUNJAB',
        stateCode: '03',
        contact: '9592901118',
    },
    {
        id: '15',
        name: 'S K INDUSTRIES',
        address: 'K.H.No. 1364,Plot No 17, Suleman Nagar, Delhi',
        gstin: '07EWFPK5843G3ZA',
        stateName: 'Delhi',
        stateCode: '07',
        contact: '8076949795',
    },
    {
        id: '7',
        name: 'SALASAR IRRIGATIONS',
        address: '156-157 Vikas Nagar, Hisar',
        gstin: '06BUTPS5711C1ZG',
        stateName: 'Haryana',
        stateCode: '06',
        contact: '9996011432',
    },
    {
        id: '11',
        name: 'Sheetal Power System',
        address: 'Shivajui Nagar, Near Tosham Hansi Bai pass, Bhiwani',
        gstin: '06ACLFS4745B2Z4',
        stateName: 'Haryana',
        stateCode: '06',
        contact: '9991303015',
    },
    {
        id: '5',
        name: 'Shiv Bijalee Panel',
        address: '6 Shastri Mandi Bhuna',
        gstin: '06DOIPK9458D1ZN',
        stateName: 'Haryana',
        stateCode: '06',
        contact: '8607820057',
    },
    {
        id: '20',
        name: 'Shiv Bijali',
        address: 'Bhuna',
        gstin: '06DOIPK9458D1ZN',
        stateName: 'Haryana',
        stateCode: '06',
        contact: '',
    },
    {
        id: '19',
        name: 'Shiv Submersible Store',
        address: 'Ding Road, Sirsa',
        gstin: '06CXGPS5844H1Z2',
        stateName: 'Haryana',
        stateCode: '06',
        contact: '',
    },
    {
        id: '12',
        name: 'Shiva Electricals',
        address: 'Plot no 238, Village Azimgarh, Cheeka, Distt Kaithal',
        gstin: '06AGLPM8768Q1Z8',
        stateName: 'Haryana',
        stateCode: '06',
        contact: '9216124939',
    },
    {
        id: '1',
        name: 'Simmiz Polychem Industries',
        address: 'Plot no 9, Sector 27-28, HISAR',
        gstin: '06CQOPD3079C1ZY',
        stateName: 'Haryana',
        stateCode: '06',
        contact: '',
    },
    {
        id: '17',
        name: 'Taneja Industries',
        address: 'Barwala Bye Pass Road, Hansi-125033',
        gstin: '06ACIPT8191R1ZH',
        stateName: 'Haryana',
        stateCode: '06',
        contact: '9354542000',
    },
    {
        id: '6',
        name: 'TARA POWER CONTROLS',
        address: 'Vill. Dhani Pal, Hansi',
        gstin: '06BNRPV9396M1ZJ',
        stateName: 'Haryana',
        stateCode: '06',
        contact: '7206461861',
    },
];

const DEFAULT_SETTINGS: AppSettings = {
    company: {
      name: 'SATNAM INDUSTRIES',
      address: '#1372/13 Barwala Road, HANSI, Dist. Hisar',
      gstin: '06AITPB4262C1ZI',
      stateName: 'Haryana',
      stateCode: '06',
      contact: '9416042331',
      uam: 'HR06A0007235',
    },
    termsAndConditions: [
        'Goods once sold cannot be taken back.',
        'Intrest @24% p.a. shall be charged if payment is not made within 15 days.',
        'Any Complaint should be made within 2 days in writing from the date of receipt of goods.',
        'All disputes subject to HISAR Jurisdiction.'
    ],
    bankDetails: {
        bankName: 'State Bank Of India',
        accountNumber: '038977549888',
        ifscCode: 'SBIN0050180',
        branch: 'Railway Road, Hissar'
    },
};


const App: React.FC = () => {
  const [buyers, setBuyers] = useState<BuyerDetails[]>(initialBuyers);

  const [settings, setSettings] = useState<AppSettings>(() => {
    try {
        const savedSettings = localStorage.getItem('invoiceAppSettings');
        return savedSettings ? JSON.parse(savedSettings) : DEFAULT_SETTINGS;
    } catch (error) {
        console.error("Failed to parse settings from localStorage", error);
        return DEFAULT_SETTINGS;
    }
  });

  const [invoice, setInvoice] = useState<InvoiceDetails>({
    buyer: {
      name: '',
      address: '',
      gstin: '',
      stateName: '',
      stateCode: '',
      contact: '',
    },
    invoiceNumber: `INV-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 9000) + 1000)}`,
    date: new Date().toISOString().split('T')[0],
    despatchedThrough: '',
    destination: '',
    modeOfPayment: '',
    items: [
      { id: 1, description: 'MS Box Type 1', hsnSac: '', quantity: 1, per: 'Pcs', rate: 0 },
    ],
    cgstRate: 9,
    sgstRate: 9,
    igstRate: 0,
  });

  const [view, setView] = useState<'form' | 'preview' | 'settings'>('form');
  const [selectedBuyerId, setSelectedBuyerId] = useState<string>('');
  
  const saveSettings = (newSettings: AppSettings) => {
    setSettings(newSettings);
    localStorage.setItem('invoiceAppSettings', JSON.stringify(newSettings));
    alert("Settings saved successfully!");
  };

  const handleBuyerChange = useCallback((buyerId: string) => {
    setSelectedBuyerId(buyerId);
    const selectedBuyer = buyers.find(b => b.id === buyerId);
    if (selectedBuyer) {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { id, ...buyerDetails } = selectedBuyer;
      let taxRates = { cgstRate: 9, sgstRate: 9, igstRate: 0 };
      // Corrected Logic: if company code matches with buyers code then it's intra-state
      if (selectedBuyer.stateCode !== settings.company.stateCode) {
          taxRates = { cgstRate: 0, sgstRate: 0, igstRate: 18 };
      }
      setInvoice(prev => ({ ...prev, buyer: buyerDetails, ...taxRates }));
    } else {
      // Reset buyer and default to intra-state taxes
      setInvoice(prev => ({
        ...prev,
        buyer: { name: '', address: '', gstin: '', stateName: '', stateCode: '', contact: '' },
        cgstRate: 9,
        sgstRate: 9,
        igstRate: 0,
      }));
    }
  }, [buyers, settings.company.stateCode]);

  const handleSaveBuyer = useCallback((buyerToSave: Omit<BuyerDetails, 'id'> & { id?: string }) => {
    setBuyers(prevBuyers => {
        let updatedBuyers: BuyerDetails[];
        if (buyerToSave.id) { // Editing existing buyer
            updatedBuyers = prevBuyers.map(b => b.id === buyerToSave.id ? { ...b, ...buyerToSave } as BuyerDetails : b);
        } else { // Adding new buyer
            const newBuyer = { ...buyerToSave, id: Date.now().toString() } as BuyerDetails;
            // Auto-select the new buyer after adding
            setTimeout(() => handleBuyerChange(newBuyer.id), 0);
            updatedBuyers = [...prevBuyers, newBuyer];
        }
        return updatedBuyers.sort((a, b) => a.name.localeCompare(b.name));
    });
  }, [handleBuyerChange]);

  const handleDeleteBuyer = useCallback((buyerId: string) => {
    if (window.confirm("Are you sure you want to delete this buyer?")) {
        setBuyers(prev => prev.filter(b => b.id !== buyerId));
        // If the deleted buyer was the selected one, reset selection
        if (selectedBuyerId === buyerId) {
            handleBuyerChange('');
        }
    }
  }, [selectedBuyerId, handleBuyerChange]);

  const updateInvoice = useCallback((updates: Partial<InvoiceDetails>) => {
    setInvoice(prev => ({ ...prev, ...updates }));
  }, []);

  const updateLineItem = useCallback((id: number, updates: Partial<Omit<LineItem, 'id'>>) => {
    setInvoice(prev => ({
      ...prev,
      items: prev.items.map(item => item.id === id ? { ...item, ...updates } : item),
    }));
  }, []);

  const addLineItem = useCallback(() => {
    setInvoice(prev => {
        if (prev.items.length >= 10) return prev;
        return {
            ...prev,
            items: [
                ...prev.items,
                { id: Date.now(), description: `MS Box Type ${prev.items.length + 1}`, hsnSac: '', quantity: 1, per: 'Pcs', rate: 0 },
            ],
        };
    });
  }, []);

  const removeLineItem = useCallback((id: number) => {
    setInvoice(prev => ({
      ...prev,
      items: prev.items.length > 1 ? prev.items.filter(item => item.id !== id) : prev.items,
    }));
  }, []);

  if (view === 'preview') {
    const fullInvoice: FullInvoiceDetails = { ...settings, ...invoice };
    return <InvoicePreview invoice={fullInvoice} onBack={() => setView('form')} />;
  }
  
  let content;
  let pageTitle = "AI Invoice Generator";
  
  if (view === 'settings') {
    content = <SettingsPage settings={settings} onSave={saveSettings} onBack={() => setView('form')} />;
    pageTitle = "Settings";
  } else {
     content = <InvoiceForm
                company={settings.company}
                invoice={invoice}
                buyers={buyers}
                selectedBuyerId={selectedBuyerId}
                updateInvoice={updateInvoice}
                updateLineItem={updateLineItem}
                addLineItem={addLineItem}
                removeLineItem={removeLineItem}
                handleBuyerChange={handleBuyerChange}
                onSaveBuyer={handleSaveBuyer}
                onDeleteBuyer={handleDeleteBuyer}
            />;
  }

  return (
    <div className="min-h-screen bg-slate-50">
        <Header 
            onPreview={() => view === 'form' && setView('preview')}
            onGoToSettings={() => setView('settings')}
            pageTitle={pageTitle}
        />
        <main className="max-w-4xl mx-auto p-4 sm:p-6 lg:p-8">
            {content}
        </main>
    </div>
  );
};

export default App;
