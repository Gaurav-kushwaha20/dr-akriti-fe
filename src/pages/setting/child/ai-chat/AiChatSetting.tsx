import ExtendedSwitch from '@/components/extended-components/extended-switch';
import FormSelect from '@/components/form/FormSelect';
import FormInputField from '@/components/form/FormTextField';
import { FormikContext, useFormik } from 'formik';
import { CloudUpload, Plus, RefreshCw } from 'lucide-react';
import React from 'react';

interface IAIConfiguration {
  id: string;
  title: string;
  subTitle: string;
  status: boolean;
}

const aiConfiguration: IAIConfiguration[] = [
  {
    id: 'ai_chat',
    title: 'Enable AI Chat',
    subTitle: 'Allow patient to interact with ai',
    status: false,
  },
  {
    id: 'notification',
    title: 'Notification',
    subTitle: 'Show AI generated alert',
    status: true,
  },
];

const AiChatSetting: React.FC = () => {
  const formik = useFormik({
    initialValues: {},
    onSubmit: () => {},
  });
  return (
    <div className="flex-1 p-4 overflow-y-auto">
      <FormikContext value={formik}>
        <div className=" bg-white rounded-[12px] shadow-[0_0_2px_0_#00000014,0_1px_4px_0_#454B571F,0_0_0_1px_#98A1B21A]">
          <p className="typo-manrope-medium-body-text-semi-bold text-text-500 py-[1.125rem] px-5">
            AI Chat / Guidance Setting
          </p>
          <div className="p-5 space-y-5 border-t border-t-text-50">
            {/*  Virtual Assistance Configuration */}
            <div className="p-5">
              <p className="typo-manrope-small-body-text-semi-bold text-text-500">
                Virtual Assistance Configuration
              </p>
              {aiConfiguration.map((item) => (
                <div key={item.id} className="p-5">
                  <p className="typo-manrope-small-body-text-medium text-text-500">{item.title}</p>
                  <div className="grid grid-cols-2 items-center py-3">
                    <p className="typo-manrope-extra-small-body-text-regular text-text-300">
                      {item.subTitle}
                    </p>
                    <div className="flex items-center gap-x-2.5">
                      <ExtendedSwitch isChecked />
                      <p className="typo-manrope-small-body-text-regular text-text-400">
                        {item.status ? 'Active' : 'InActive'}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
              <div className="p-5">
                <p className="typo-manrope-small-body-text-medium text-text-500">
                  Default Mreeting Message
                </p>
                <div className="grid grid-cols-2 items-center py-3">
                  <p className="typo-manrope-extra-small-body-text-regular text-text-300">
                    Default Message to send to user
                  </p>
                  <FormInputField
                    label=""
                    name="default_message"
                    placeholder="Enter default message to user"
                  />
                </div>
              </div>
            </div>

            {/* Suggested Prompts */}
            <div className="p-5">
              <p className="typo-manrope-small-body-text-semi-bold text-text-500">
                Suggested Prompts
              </p>
              <div className="p-5 space-y-5">
                <p className="typo-manrope-medium-body-text-semi-bold text-text-500">
                  Add New Prompts
                </p>
                <div className="grid grid-cols-7 gap-x-5">
                  <FormInputField
                    mainWrapperClassName="col-span-2"
                    label=""
                    name="ip_address"
                    placeholder="IP Address"
                  />
                  <FormInputField
                    mainWrapperClassName="col-span-2"
                    label=""
                    name="phone_no"
                    placeholder="Phone Number"
                  />
                  <FormInputField
                    mainWrapperClassName="col-span-2"
                    label=""
                    name="contact_details"
                    placeholder="Contact Details"
                  />
                  <button className="secondary-bg-button flex items-center gap-x-2.5 w-fit">
                    <Plus /> Add Number
                  </button>
                </div>
              </div>
            </div>

            {/* Account Recovery */}
            <div className="p-5">
              <p className="typo-manrope-small-body-text-semi-bold text-text-500">
                Account Recovery
              </p>
              <div className="p-5">
                <p className="typo-manrope-extra-small-body-text-regular text-text-300">
                  Account Recovery
                </p>
                <div className="flex items-center gap-x-6">
                  <p className="typo-manrope-extra-small-body-text-regular text-text-300">
                    Preferred method for account recovery
                  </p>
                  <FormSelect
                    label=""
                    className="w-1/2"
                    name="account_recovery"
                    placeholder="Select Account Recovery"
                    options={[]}
                  />
                </div>
              </div>
            </div>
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
      </FormikContext>
    </div>
  );
};

export default AiChatSetting;
