import React from 'react';
import { FullInvoiceDetails } from '../types';

interface InvoicePreviewProps {
  invoice: FullInvoiceDetails;
  onBack: () => void;
}

// Helper function to convert numbers to words in Indian numbering system
const numberToWords = (num: number): string => {
    if (num === 0) return 'Zero';

    const ones = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];
    const teens = ['Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
    const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

    const convertLessThanOneThousand = (n: number): string => {
        let word = '';
        if (n >= 100) {
            word += ones[Math.floor(n / 100)] + ' Hundred';
            n %= 100;
            if (n > 0) {
                word += ' '; // Using space instead of 'and' for modern style
            }
        }
        if (n >= 10 && n < 20) {
            word += teens[n - 10];
        } else if (n >= 20) {
            word += tens[Math.floor(n / 10)];
            n %= 10;
            if (n > 0) {
                word += ' ' + ones[n];
            }
        } else if (n > 0) {
            word += ones[n];
        }
        return word;
    };

    let words = '';
    let number = Math.floor(num);

    if (number === 0) {
        return 'Zero';
    }

    if (Math.floor(number / 10000000) > 0) {
        words += convertLessThanOneThousand(Math.floor(number / 10000000)) + ' Crore ';
        number %= 10000000;
    }
    if (Math.floor(number / 100000) > 0) {
        words += convertLessThanOneThousand(Math.floor(number / 100000)) + ' Lakh ';
        number %= 100000;
    }
    if (Math.floor(number / 1000) > 0) {
        words += convertLessThanOneThousand(Math.floor(number / 1000)) + ' Thousand ';
        number %= 1000;
    }
    if (number > 0) {
        words += convertLessThanOneThousand(number);
    }

    const result = words.trim().replace(/\s+/g, ' ');
    return result.charAt(0).toUpperCase() + result.slice(1);
};


const InvoicePreview: React.FC<InvoicePreviewProps> = ({ invoice, onBack }) => {

  const taxableAmount = invoice.items.reduce((acc, item) => acc + item.quantity * item.rate, 0);
  const cgstAmount = (taxableAmount * invoice.cgstRate) / 100;
  const sgstAmount = (taxableAmount * invoice.sgstRate) / 100;
  const igstAmount = (taxableAmount * invoice.igstRate) / 100;
  const totalTaxAmount = cgstAmount + sgstAmount + igstAmount;
  const totalAmount = taxableAmount + totalTaxAmount;
  
  const handlePrint = () => {
    window.print();
  };
  
  const formatCurrency = (amount: number) => {
      return new Intl.NumberFormat('en-IN', {
          style: 'decimal',
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
      }).format(amount);
  };

  return (
    <div className="invoice-preview-wrapper bg-slate-200 min-h-screen p-4 sm:p-8 font-sans text-sm">
        <div className="max-w-5xl mx-auto">
            <div className="no-print mb-6 flex justify-between items-center">
                <button
                    onClick={onBack}
                    className="px-4 py-2 bg-white text-slate-700 border border-slate-300 rounded-md shadow-sm hover:bg-slate-50"
                >
                    &larr; Back to Editor
                </button>
                <button
                    onClick={handlePrint}
                    className="px-4 py-2 bg-indigo-600 text-white rounded-md shadow-sm hover:bg-indigo-700"
                >
                    Print / Save as PDF
                </button>
            </div>
            <div id="invoice-preview" className="bg-white p-6 shadow-lg border border-black text-black">
                <h2 className="text-center font-bold text-lg">TAX INVOICE</h2>
                
                <div className="text-center my-2">
                    <h1 className="text-5xl font-bold">{invoice.company.name}</h1>
                    <p className="text-xs">{invoice.company.address}</p>
                </div>

                <div className="grid grid-cols-2 border-t border-b border-black">
                    <div className="col-span-1 border-r border-black p-2 space-y-1">
                        <p><strong>GSTIN/UIN:</strong> {invoice.company.gstin}</p>
                        <p><strong>State Name:</strong> {invoice.company.stateName}, <strong>Code:</strong> {invoice.company.stateCode}</p>
                        <p><strong>Contact:</strong> {invoice.company.contact}</p>
                        <p><strong>UAM:</strong> {invoice.company.uam}</p>
                        <div className="border-t border-black mt-1 pt-1">
                          <p className="font-bold">Buyer:</p>
                          <p className="font-bold">{invoice.buyer.name}</p>
                          <p>{invoice.buyer.address}</p>
                          <p><strong>GSTIN/UIN:</strong> {invoice.buyer.gstin}</p>
                          <p><strong>State Name:</strong> {invoice.buyer.stateName}, <strong>Code:</strong> {invoice.buyer.stateCode}</p>
                          <p><strong>Contact:</strong> {invoice.buyer.contact}</p>
                        </div>
                    </div>
                    <div className="col-span-1 p-2 space-y-1">
                         <p><strong>Dated:</strong> {new Date(invoice.date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric'})}</p>
                         <p><strong>Invoice:</strong> {invoice.invoiceNumber}</p>
                         <p>&nbsp;</p>
                         <p>&nbsp;</p>
                         
                         <div className="border-t border-black mt-1 pt-1">
                             <p><strong>Mode/Terms of Payment:</strong> {invoice.modeOfPayment}</p>
                             <p><strong>Despatched through:</strong> {invoice.despatchedThrough}</p>
                             <p><strong>Destination:</strong> {invoice.destination}</p>
                         </div>
                         <p>&nbsp;</p>
                         <p>&nbsp;</p>

                    </div>
                </div>

                <table className="w-full">
                    <thead>
                        <tr className="border-b border-black bg-slate-100">
                            <th className="p-1 text-left font-bold w-10">S.No.</th>
                            <th className="p-1 text-left font-bold">Description of Goods</th>
                            <th className="p-1 text-center font-bold w-24">HSN/SAC</th>
                            <th className="p-1 text-center font-bold w-24">Quantity</th>
                            <th className="p-1 text-center font-bold w-24">Rate</th>
                            <th className="p-1 text-center font-bold w-16">per</th>
                            <th className="p-1 text-right font-bold w-32">Amount</th>
                        </tr>
                    </thead>
                    <tbody>
                        {Array.from({ length: 10 }).map((_, index) => {
                            const item = invoice.items[index];
                            const rowClass = `border-b border-dotted border-gray-400 align-top h-7 ${index % 2 !== 0 ? 'bg-slate-50' : ''}`;
                            if (item) {
                                return (
                                    <tr key={item.id} className={rowClass}>
                                        <td className="p-1 text-left">{index + 1}</td>
                                        <td className="p-1 text-left">{item.description}</td>
                                        <td className="p-1 text-center">{item.hsnSac}</td>
                                        <td className="p-1 text-center">{item.quantity}</td>
                                        <td className="p-1 text-center">{formatCurrency(item.rate)}</td>
                                        <td className="p-1 text-center">{item.per}</td>
                                        <td className="p-1 text-right">{formatCurrency(item.quantity * item.rate)}</td>
                                    </tr>
                                );
                            } else {
                                return (
                                    <tr key={`blank-${index}`} className={rowClass}>
                                        <td className="p-1 text-left">&nbsp;</td>
                                        <td className="p-1">&nbsp;</td>
                                        <td className="p-1">&nbsp;</td>
                                        <td className="p-1">&nbsp;</td>
                                        <td className="p-1">&nbsp;</td>
                                        <td className="p-1">&nbsp;</td>
                                        <td className="p-1">&nbsp;</td>
                                    </tr>
                                );
                            }
                        })}
                    </tbody>
                    <tfoot className="bg-slate-100">
                        {invoice.igstRate > 0 ? (
                            <tr className="border-b border-black font-bold">
                                <td colSpan={6} className="p-1 text-right">IGST</td>
                                <td className="p-1 text-right">{formatCurrency(igstAmount)}</td>
                            </tr>
                        ) : (
                            <>
                                <tr className="border-b border-dotted border-gray-400 font-bold">
                                    <td colSpan={6} className="p-1 text-right">CGST</td>
                                    <td className="p-1 text-right">{formatCurrency(cgstAmount)}</td>
                                </tr>
                                <tr className="border-b border-black font-bold">
                                    <td colSpan={6} className="p-1 text-right">SGST</td>
                                    <td className="p-1 text-right">{formatCurrency(sgstAmount)}</td>
                                </tr>
                            </>
                        )}
                         <tr className="border-b-2 border-black font-bold text-lg">
                            <td colSpan={6} className="p-1 text-right">Total</td>
                            <td className="p-1 text-right">{formatCurrency(totalAmount)}</td>
                        </tr>
                    </tfoot>
                </table>

                <div className="p-1 border-b border-black">
                    <p><strong>Amount Chargeable (in words):</strong> <span className="font-bold">INR {numberToWords(totalAmount)} Only</span></p>
                </div>

                <table className="w-full text-center">
                    {invoice.igstRate > 0 ? (
                        <>
                        <thead className="bg-slate-100">
                            <tr className="border-b border-black">
                                <th rowSpan={2} className="p-1 font-bold border-r border-black">HSN/SAC</th>
                                <th rowSpan={2} className="p-1 font-bold border-r border-black">Taxable Value</th>
                                <th colSpan={2} className="p-1 font-bold border-r border-black">IGST</th>
                                <th rowSpan={2} className="p-1 font-bold">Total Tax Amount</th>
                            </tr>
                            <tr className="border-b border-black">
                                <th className="p-1 font-bold border-r border-black">Rate</th>
                                <th className="p-1 font-bold border-r border-black">Amount</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="border-b-2 border-black">
                                <td className="p-1 border-r border-black">{invoice.items.map(i => i.hsnSac).filter(Boolean).join(', ')}</td>
                                <td className="p-1 border-r border-black">{formatCurrency(taxableAmount)}</td>
                                <td className="p-1 border-r border-black">{invoice.igstRate}%</td>
                                <td className="p-1 border-r border-black">{formatCurrency(igstAmount)}</td>
                                <td>{formatCurrency(totalTaxAmount)}</td>
                            </tr>
                        </tbody>
                        </>
                    ) : (
                        <>
                        <thead className="bg-slate-100">
                            <tr className="border-b border-black">
                                <th rowSpan={2} className="p-1 font-bold border-r border-black">HSN/SAC</th>
                                <th rowSpan={2} className="p-1 font-bold border-r border-black">Taxable Value</th>
                                <th colSpan={2} className="p-1 font-bold border-r border-black">CGST</th>
                                <th colSpan={2} className="p-1 font-bold border-r border-black">SGST</th>
                                <th rowSpan={2} className="p-1 font-bold">Total Tax Amount</th>
                            </tr>
                            <tr className="border-b border-black">
                                <th className="p-1 font-bold border-r border-black">Rate</th>
                                <th className="p-1 font-bold border-r border-black">Amount</th>
                                <th className="p-1 font-bold border-r border-black">Rate</th>
                                <th className="p-1 font-bold border-r border-black">Amount</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="border-b-2 border-black">
                                <td className="p-1 border-r border-black">{invoice.items.map(i => i.hsnSac).filter(Boolean).join(', ')}</td>
                                <td className="p-1 border-r border-black">{formatCurrency(taxableAmount)}</td>
                                <td className="p-1 border-r border-black">{invoice.cgstRate}%</td>
                                <td className="p-1 border-r border-black">{formatCurrency(cgstAmount)}</td>
                                <td className="p-1 border-r border-black">{invoice.sgstRate}%</td>
                                <td className="p-1 border-r border-black">{formatCurrency(sgstAmount)}</td>
                                <td>{formatCurrency(totalTaxAmount)}</td>
                            </tr>
                        </tbody>
                        </>
                    )}
                </table>
                 <div className="p-1 border-b border-black">
                    <p><strong>Tax Amount (in words):</strong> <span className="font-bold">INR {numberToWords(totalTaxAmount)} Only</span></p>
                </div>

                <div className="grid grid-cols-2 mt-2">
                    <div className="pr-2">
                        <p className="font-bold underline">TERMS & CONDITIONS:</p>
                        <ol className="list-decimal list-inside text-xs">
                           {invoice.termsAndConditions.map((term, i) => <li key={i}>{term}</li>)}
                        </ol>
                    </div>
                    <div className="border-l border-black pl-2">
                        <p className="font-bold">Company's Bank Details</p>
                        <p><strong>Bank Name:</strong> {invoice.bankDetails.bankName}</p>
                        <p><strong>A/c No.:</strong> {invoice.bankDetails.accountNumber}</p>
                        <p><strong>IFS Code:</strong> {invoice.bankDetails.ifscCode}</p>
                        <p><strong>Branch:</strong> {invoice.bankDetails.branch}</p>
                        <div className="mt-8 text-right">
                           <p className="font-bold">For M/s {invoice.company.name}</p>
                           <p className="mt-12">Authorised Signatory</p>
                        </div>
                    </div>
                </div>
                
                <p className="text-center mt-4 font-semibold">This is a Computer Generated Invoice</p>
            </div>
        </div>
    </div>
  );
};

export default InvoicePreview;