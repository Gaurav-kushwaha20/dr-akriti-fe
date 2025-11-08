import ExtendedSwitch from '@/components/extended-components/extended-switch';
import FormInputField from '@/components/form/FormTextField';
import { InputFile } from '@/components/form/InputFile';
import { FormikContext, useFormik } from 'formik';
import { CloudUpload, Pen, RefreshCw } from 'lucide-react';
import React from 'react';

interface IPaymentMethod {
  id: string;
  title: string;
  subTitle: string;
  status: boolean;
}
const paymentMethod: IPaymentMethod[] = [
  {
    id: 'bank_transfer',
    status: true,
    title: 'Bank Transfer',
    subTitle: 'Direct Bank Transfer',
  },
  {
    id: 'creadit_debit_card',
    status: true,
    title: 'Creadit/Debit Card',
    subTitle: 'Direct Bank Transfer',
  },
  {
    id: 'e-sewa',
    status: false,
    title: 'e-sewa',
    subTitle: 'e-sewa digital wallet',
  },
  {
    id: 'khalti',
    status: false,
    title: 'Khalti',
    subTitle: 'khalti digital wallet',
  },
  {
    id: 'cash',
    status: true,
    title: 'Cash',
    subTitle: 'Cash Payment',
  },
];

interface ICurrencyTaxSetting {
  id: string;
  title: string;
  subTitle: string;
  placeholder: string;
}
const currencyTaxSetting: ICurrencyTaxSetting[] = [
  {
    id: 'default_currency',
    title: 'Currency',
    subTitle: 'Default Currency for billing',
    placeholder: 'NRP (Nepali Rupees)',
  },
  {
    id: 'vat_tax_rate',
    title: 'Vat / Tax Rate (%)',
    subTitle: 'Default Tax Percentage',
    placeholder: 'Enter default tax percentage',
  },
  {
    id: 'invoice_prefix',
    title: 'Invoice Prefix',
    subTitle: 'Prefix for invoice number',
    placeholder: 'Enter prefix for invoice number',
  },
];

const InvoiceBillingSetting: React.FC = () => {
  const formik = useFormik({
    initialValues: {},
    onSubmit: () => {},
  });
  return (
    <div className="flex-1 p-4 overflow-y-auto">
      <FormikContext value={formik}>
        <div className=" bg-white rounded-[12px] shadow-[0_0_2px_0_#00000014,0_1px_4px_0_#454B571F,0_0_0_1px_#98A1B21A]">
          <p className="typo-manrope-medium-body-text-semi-bold text-text-500 py-[1.125rem] px-5">
            Invoice & Billing Setting
          </p>
          <div className="p-5 space-y-5 border-t border-t-text-50">
            {/* Currency & Tax Settings */}
            <div className="p-5">
              <p className="typo-manrope-small-body-text-semi-bold text-text-500">
                Currency & Tax Settings
              </p>
              {currencyTaxSetting.map((item) => (
                <div className="p-5">
                  <p className="typo-manrope-small-body-text-medium text-text-500">{item.title}</p>
                  <div className="grid grid-cols-2 items-center">
                    <p className="typo-manrope-extra-small-body-text-regular text-text-300">
                      {item.subTitle}
                    </p>
                    <FormInputField label="" name={item.id} placeholder={item.placeholder} />
                  </div>
                </div>
              ))}
            </div>

            {/* Accepted Payment Method */}
            <div className="p-5">
              <p className="typo-manrope-small-body-text-semi-bold text-text-500">
                Accepted Payment Method
              </p>
              {paymentMethod.map((item) => (
                <div key={item.id} className="p-5 flex items-center gap-x-7">
                  <button className="p-4 shadow-[0_2px_5px_0_#26334D1F] bg-white rounded-[12px]">
                    <Pen size={14} className="text-secondary-500 shrink-0" />
                  </button>

                  <div className="space-y-1.5 w-40">
                    <p className="typo-manrope-small-body-text-medium text-text-500">
                      {item.title}
                    </p>
                    <p className="typo-manrope-extra-small-body-text-regular text-text-300">
                      {item.subTitle}
                    </p>
                  </div>

                  <div className="flex items-center gap-x-2.5">
                    <ExtendedSwitch isChecked={item.status} />
                    <p className="typo-manrope-small-body-text-regular text-text-400">
                      {item?.status ? 'Enabled' : 'Disabled'}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Invoice Template */}
            <div className="p-5">
              <p className="typo-manrope-small-body-text-semi-bold text-text-500">
                Invoice Template
              </p>
              <InputFile label="" name="invoice Template" />
            </div>

            <div className="px-5 py-5 flex items-center justify-end gap-x-5">
              <button className="secondary-button flex items-center gap-x-2.5">
                <RefreshCw /> Reset All
              </button>
              <button className="secondary-bg-button flex items-center gap-x-2.5">
                <CloudUpload />
                Save All Changes{' '}
              </button>
            </div>
          </div>
        </div>
      </FormikContext>
    </div>
  );
};

export default InvoiceBillingSetting;
