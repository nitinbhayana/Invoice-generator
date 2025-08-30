
import React, { useState, useCallback, useEffect } from 'react';
import { InvoiceDetails, BuyerDetails, LineItem, CompanyDetails } from '../types';
import { generateDescription } from '../services/geminiService';
import MagicWandIcon from './icons/MagicWandIcon';
import PlusIcon from './icons/PlusIcon';
import TrashIcon from './icons/TrashIcon';

const EditIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
    </svg>
);

interface InvoiceFormProps {
  invoice: InvoiceDetails;
  company: CompanyDetails;
  buyers: BuyerDetails[];
  selectedBuyerId: string;
  updateInvoice: (updates: Partial<InvoiceDetails>) => void;
  updateLineItem: (id: number, updates: Partial<Omit<LineItem, 'id'>>) => void;
  addLineItem: () => void;
  removeLineItem: (id: number) => void;
  handleBuyerChange: (buyerId: string) => void;
  onSaveBuyer: (buyer: Omit<BuyerDetails, 'id'> & { id?: string }) => void;
  onDeleteBuyer: (buyerId: string) => void;
}

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="bg-white p-6 rounded-lg shadow-md mb-8">
        <h2 className="text-lg font-semibold text-slate-800 border-b border-slate-200 pb-3 mb-6">{title}</h2>
        {children}
    </div>
);

const InputField: React.FC<{ name?: string; label: string; value: string | number; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; type?: string; placeholder?: string }> = ({ name, label, value, onChange, type = "text", placeholder }) => (
    <div>
        <label className="block text-sm font-medium text-slate-600 mb-1">{label}</label>
        <input
            name={name}
            type={type}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
        />
    </div>
);

const BuyerFormModal: React.FC<{ isOpen: boolean; onClose: () => void; onSave: (buyer: Omit<BuyerDetails, 'id'> & { id?: string }) => void; buyer: BuyerDetails | null }> = ({ isOpen, onClose, onSave, buyer }) => {
    const [formData, setFormData] = useState<Omit<BuyerDetails, 'id'>>({ name: '', address: '', gstin: '', stateName: '', stateCode: '', contact: '' });
    
    useEffect(() => {
        if (buyer) {
            const { id, ...buyerData } = buyer;
            setFormData(buyerData);
        } else {
            setFormData({ name: '', address: '', gstin: '', stateName: '', stateCode: '', contact: '' });
        }
    }, [buyer, isOpen]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave({ id: buyer?.id, ...formData });
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4">
            <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-lg">
                <h2 className="text-xl font-bold mb-4">{buyer ? 'Edit Buyer' : 'Add New Buyer'}</h2>
                <form onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <InputField name="name" label="Name" value={formData.name} onChange={handleChange} />
                        <InputField name="gstin" label="GSTIN" value={formData.gstin} onChange={handleChange} />
                        <div className="md:col-span-2">
                            <InputField name="address" label="Address" value={formData.address} onChange={handleChange} />
                        </div>
                        <InputField name="stateName" label="State Name" value={formData.stateName} onChange={handleChange} />
                        <InputField name="stateCode" label="State Code" value={formData.stateCode} onChange={handleChange} />
                        <InputField name="contact" label="Contact" value={formData.contact} onChange={handleChange} />
                    </div>
                    <div className="mt-6 flex justify-end gap-3">
                        <button type="button" onClick={onClose} className="px-4 py-2 bg-slate-200 text-slate-800 rounded-md hover:bg-slate-300">Cancel</button>
                        <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700">Save Buyer</button>
                    </div>
                </form>
            </div>
        </div>
    );
};


const InvoiceForm: React.FC<InvoiceFormProps> = ({ invoice, company, buyers, selectedBuyerId, updateInvoice, updateLineItem, addLineItem, removeLineItem, handleBuyerChange, onSaveBuyer, onDeleteBuyer }) => {
    const [aiLoading, setAiLoading] = useState<Record<string, boolean>>({});
    const [isBuyerModalOpen, setIsBuyerModalOpen] = useState(false);
    const [editingBuyer, setEditingBuyer] = useState<BuyerDetails | null>(null);

    const handleGenerateDescription = useCallback(async (id: number, currentDescription: string) => {
        setAiLoading(prev => ({ ...prev, [`desc-${id}`]: true }));
        const newDescription = await generateDescription(currentDescription || "product description");
        updateLineItem(id, { description: newDescription });
        setAiLoading(prev => ({ ...prev, [`desc-${id}`]: false }));
    }, [updateLineItem]);

    const handleOpenAddBuyerModal = () => {
        setEditingBuyer(null);
        setIsBuyerModalOpen(true);
    };

    const handleOpenEditBuyerModal = () => {
        const buyerToEdit = buyers.find(b => b.id === selectedBuyerId);
        if (buyerToEdit) {
            setEditingBuyer(buyerToEdit);
            setIsBuyerModalOpen(true);
        }
    };

    return (
        <form onSubmit={(e) => e.preventDefault()}>
            <BuyerFormModal isOpen={isBuyerModalOpen} onClose={() => setIsBuyerModalOpen(false)} onSave={onSaveBuyer} buyer={editingBuyer} />

            <Section title="Company Details (Bill From)">
                <div className="p-4 bg-slate-50 rounded-md text-sm space-y-2">
                    <p><strong>Name:</strong> {company.name}</p>
                    <p><strong>Address:</strong> {company.address}</p>
                    <p><strong>GSTIN/UIN:</strong> {company.gstin}</p>
                    <p><strong>Contact:</strong> {company.contact}</p>
                    <p><strong>UAM:</strong> {company.uam}</p>
                </div>
            </Section>

            <Section title="Buyer Details (Bill To)">
                 <div className="flex items-center gap-2 mb-4">
                    <select
                        value={selectedBuyerId}
                        onChange={(e) => handleBuyerChange(e.target.value)}
                        className="flex-grow px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                    >
                        <option value="">-- Select a Buyer --</option>
                        {buyers.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
                    </select>
                    <button type="button" onClick={handleOpenAddBuyerModal} className="px-4 py-2 text-sm font-medium rounded-md text-indigo-700 bg-indigo-100 hover:bg-indigo-200">Add New</button>
                 </div>
                {invoice.buyer.name && (
                     <div className="relative p-4 bg-slate-50 rounded-md text-sm">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div><span className="font-semibold">Name:</span> {invoice.buyer.name}</div>
                            <div><span className="font-semibold">GSTIN:</span> {invoice.buyer.gstin}</div>
                            <div className="md:col-span-2"><span className="font-semibold">Address:</span> {invoice.buyer.address}</div>
                            <div><span className="font-semibold">State:</span> {invoice.buyer.stateName} (Code: {invoice.buyer.stateCode})</div>
                            <div><span className="font-semibold">Contact:</span> {invoice.buyer.contact}</div>
                        </div>
                        <div className="absolute top-2 right-2 flex gap-1">
                             <button type="button" onClick={handleOpenEditBuyerModal} className="p-1 text-slate-500 hover:text-indigo-600" aria-label="Edit buyer"><EditIcon /></button>
                             <button type="button" onClick={() => onDeleteBuyer(selectedBuyerId)} className="p-1 text-slate-500 hover:text-red-600" aria-label="Delete buyer"><TrashIcon /></button>
                        </div>
                     </div>
                )}
            </Section>

            <Section title="Invoice & Dispatch Details">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <InputField label="Invoice Number" value={invoice.invoiceNumber} onChange={(e) => updateInvoice({ invoiceNumber: e.target.value })} />
                    <InputField label="Date" value={invoice.date} onChange={(e) => updateInvoice({ date: e.target.value })} type="date" />
                    <InputField label="Mode/Terms of Payment" value={invoice.modeOfPayment} onChange={(e) => updateInvoice({ modeOfPayment: e.target.value })} />
                    <InputField label="Despatched Through" value={invoice.despatchedThrough} onChange={(e) => updateInvoice({ despatchedThrough: e.target.value })} />
                    <InputField label="Destination" value={invoice.destination} onChange={(e) => updateInvoice({ destination: e.target.value })} />
                </div>
            </Section>

            <Section title="Items">
                <div className="space-y-4">
                    {invoice.items.map((item, index) => (
                        <div key={item.id} className="grid grid-cols-12 gap-x-2 gap-y-2 items-end p-3 bg-slate-50 rounded-md">
                            <div className="col-span-12 sm:col-span-5 relative">
                                <label className="block text-sm font-medium text-slate-600 mb-1">Description</label>
                                <div className="relative">
                                    <input type="text" value={item.description} placeholder="Item description" onChange={(e) => updateLineItem(item.id, { description: e.target.value })} className="w-full pl-3 pr-10 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
                                    <button type="button" onClick={() => handleGenerateDescription(item.id, item.description)} disabled={aiLoading[`desc-${item.id}`]} className="absolute inset-y-0 right-0 flex items-center px-2 text-indigo-600 hover:text-indigo-800 disabled:text-slate-400">
                                        {aiLoading[`desc-${item.id}`] ? <div className="w-4 h-4 border-2 border-slate-300 border-t-indigo-500 rounded-full animate-spin"></div> : <MagicWandIcon />}
                                    </button>
                                </div>
                            </div>
                            <div className="col-span-6 sm:col-span-2"> <InputField label="HSN/SAC" value={item.hsnSac} onChange={(e) => updateLineItem(item.id, { hsnSac: e.target.value })} /> </div>
                            <div className="col-span-6 sm:col-span-1"> <InputField label="Qty" value={item.quantity} onChange={(e) => updateLineItem(item.id, { quantity: parseFloat(e.target.value) || 0 })} type="number" /> </div>
                            <div className="col-span-6 sm:col-span-1"> <InputField label="Per" value={item.per} onChange={(e) => updateLineItem(item.id, { per: e.target.value })} /> </div>
                            <div className="col-span-6 sm:col-span-2"> <InputField label="Rate" value={item.rate} onChange={(e) => updateLineItem(item.id, { rate: parseFloat(e.target.value) || 0 })} type="number" /> </div>
                             <div className="col-span-12 sm:col-span-1 flex items-center justify-end h-10">
                                <button type="button" onClick={() => removeLineItem(item.id)} className="text-slate-400 hover:text-red-600 p-2" aria-label="Remove item">
                                    <TrashIcon />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
                <button type="button" onClick={addLineItem} disabled={invoice.items.length >= 10} className="mt-4 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-indigo-700 bg-indigo-100 hover:bg-indigo-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-slate-100 disabled:text-slate-400 disabled:cursor-not-allowed">
                    <PlusIcon /> <span className="ml-2">Add Item</span>
                </button>
            </Section>
            
            <Section title="Taxes">
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <InputField label="CGST Rate (%)" value={invoice.cgstRate} onChange={(e) => updateInvoice({ cgstRate: parseFloat(e.target.value) || 0 })} type="number" />
                    <InputField label="SGST Rate (%)" value={invoice.sgstRate} onChange={(e) => updateInvoice({ sgstRate: parseFloat(e.target.value) || 0 })} type="number" />
                    <InputField label="IGST Rate (%)" value={invoice.igstRate} onChange={(e) => updateInvoice({ igstRate: parseFloat(e.target.value) || 0 })} type="number" />
                </div>
            </Section>
        </form>
    );
};

export default InvoiceForm;
