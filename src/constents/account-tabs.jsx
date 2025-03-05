import AccountIcon from '../pages/publisher/account/accounticons/AccountIcon';
import CompanyInfoIcon from '../pages/publisher/account/accounticons/CompanyInfoIcon';
import PaymentIcon from '../pages/publisher/account/accounticons/PaymentIcon';
import ChangePasswordIcon from '../pages/publisher/account/accounticons/ChangePasswordIcon';


const accountTabs = [
    {
        id: 1,
        title: 'Account Information',
        tab: 'account-information',
        icon: <AccountIcon />
    },
    {
        id: 2,
        title: 'Company Information',
        tab: 'company-information',
        icon: <CompanyInfoIcon />
    },
    {
        id: 3,
        title: 'Payment Information',
        tab: 'payment-information',
        icon: <PaymentIcon />
    },
    {
        id: 4,
        title: 'Change Password',
        tab: 'change-password',
        icon: <ChangePasswordIcon />
    }
];



export default accountTabs