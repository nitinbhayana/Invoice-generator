
import React, { useState, useEffect } from 'react';
import { AppSettings } from '../types';

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="bg-white p-6 rounded-lg shadow-md mb-8">
        <h2 className="text-lg font-semibold text-slate-800 border-b border-slate-200 pb-3 mb-6">{title}</h2>
        {children}
    </div>
);

const InputField: React.FC<{ name: string; label: string; value: string | number; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; type?: string; placeholder?: string }> = ({ name, label, value, onChange, type = "text", placeholder }) => (
    <div>
        <label htmlFor={name} className="block text-sm font-medium text-slate-600 mb-1">{label}</label>
        <input
            id={name}
            name={name}
            type={type}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
        />
    </div>
);

const TextAreaField: React.FC<{ name: string; label: string; value: string; onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void; rows?: number; placeholder?: string }> = ({ name, label, value, onChange, rows=3, placeholder }) => (
    <div>
        <label htmlFor={name} className="block text-sm font-medium text-slate-600 mb-1">{label}</label>
        <textarea
            id={name}
            name={name}
            value={value}
            onChange={onChange}
            rows={rows}
            placeholder={placeholder}
            className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
        />
    </div>
);


interface SettingsPageProps {
    settings: AppSettings;
    onSave: (settings: AppSettings) => void;
    onBack: () => void;
}

const SettingsPage: React.FC<SettingsPageProps> = ({ settings, onSave, onBack }) => {
    const [formData, setFormData] = useState<AppSettings>(settings);
    
    useEffect(() => {
        setFormData(settings);
    }, [settings]);

    const handleCompanyChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, company: { ...prev.company, [name]: value } }));
    };

    const handleBankChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, bankDetails: { ...prev.bankDetails, [name]: value } }));
    };
    
    const handleTermsChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        setFormData(prev => ({ ...prev, termsAndConditions: e.target.value.split('\n') }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData);
    };

    return (
         <form onSubmit={handleSubmit}>
            <Section title="Company Details (Bill From)">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <InputField name="name" label="Company Name" value={formData.company.name} onChange={handleCompanyChange} />
                    <InputField name="gstin" label="GSTIN/UIN" value={formData.company.gstin} onChange={handleCompanyChange} />
                    <div className="md:col-span-2">
                        <InputField name="address" label="Address" value={formData.company.address} onChange={handleCompanyChange} />
                    </div>
                    <InputField name="stateName" label="State Name" value={formData.company.stateName} onChange={handleCompanyChange} />
                    <InputField name="stateCode" label="State Code" value={formData.company.stateCode} onChange={handleCompanyChange} />
                    <InputField name="contact" label="Contact" value={formData.company.contact} onChange={handleCompanyChange} />
                    <InputField name="uam" label="UAM" value={formData.company.uam} onChange={handleCompanyChange} />
                </div>
            </Section>

            <Section title="Bank Details">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <InputField name="bankName" label="Bank Name" value={formData.bankDetails.bankName} onChange={handleBankChange} />
                    <InputField name="accountNumber" label="Account No." value={formData.bankDetails.accountNumber} onChange={handleBankChange} />
                    <InputField name="ifscCode" label="IFSC Code" value={formData.bankDetails.ifscCode} onChange={handleBankChange} />
                    <InputField name="branch" label="Branch" value={formData.bankDetails.branch} onChange={handleBankChange} />
                </div>
            </Section>

            <Section title="Terms & Conditions">
                 <TextAreaField 
                    name="terms"
                    label="Terms (one per line)" 
                    value={formData.termsAndConditions.join('\n')} 
                    onChange={handleTermsChange}
                    rows={5}
                />
            </Section>
            
            <div className="flex justify-between items-center mt-8">
                <button
                    type="button"
                    onClick={onBack}
                    className="px-6 py-2 bg-white text-slate-700 border border-slate-300 rounded-md shadow-sm hover:bg-slate-50"
                >
                    &larr; Back to Invoice
                </button>
                 <button type="submit" className="px-6 py-2 bg-indigo-600 text-white rounded-md shadow-sm hover:bg-indigo-700">
                    Save Settings
                </button>
            </div>
        </form>
    );
};

export default SettingsPage;
