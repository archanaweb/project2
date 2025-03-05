import {useEffect, useRef} from 'react'; 
const Privacy = () => {
  const translateRef = useRef(null);

  useEffect(() => {
    let interValId;

    const checkGoogleTranslate = () => {
      if(window.google && window.google.translate){
        clearInterval(interValId);
        window.googleTranslateElementInit = () => {
          new window.google.translate.TranslateElement(
            { pageLanguage: "en", autoDisplay: false },
            translateRef.current
          );
          window.googleTranslateElementInitialized = true;
        };
      }
    }

    interValId = setInterval(checkGoogleTranslate, 100);
  }, []);

  return (
    <main className="min-h-[93vh]">

    <div className="max-w-7xl mx-auto pt-24 pb-10 px-4 md:pt-28 md:pb-16 md:px-6">
      <h1 className="text-center font-bold text-5xl text-transparent bg-clip-text bg-gradient-to-br from-pink-600 via-primary to-orange-400">Privacy</h1>


      <div className="mt-4">
      <div id="google_translate_element2" ref={translateRef} role="region" aria-label="Google Translate Widget"></div>
      </div>

      <p className="mt-8">This Privacy Policy governs the manner in which Opinion Universe (referred to herein as "We", "Us," or Opinion Universe") collects, uses, maintains and discloses information collected from users of the Opinionuniverse.com website ("Website"). This Privacy Policy applies to the website and all mobile applications, products and services offered by Opinionuniverse.com (collectively, the "Site"). By visiting or using the Site, you accept the practices described in this Privacy Policy. Users of the Site include consumers who visit the Site and affiliates and advertisers who work with Opinion Universe via the Site and provide us with personal information.</p>

      <h4 className="mt-8 font-bold text-lg">COMPANY DETAILS</h4>
      <p className="mt-4"><span className="font-bold">Company Name:</span> OTMR Survey (OPC) PVT LTD.</p>
      <p><span className="font-bold">Country of Operation:</span> India</p>
      <p><span className="font-bold">Email Address:</span> <a href="mailto:support@Opinionuniverse.com" className="text-primary hover:text-red-600 transition-one">support@Opinionuniverse.com</a></p>
      <p><span className="font-bold">Postal address:</span> SONAILI KATIHAR MOR BIHAR KANTIYA TOLA NEAR ABC PUBLIC SCHOOL WARD NO 13  - PC  855114 (India)</p>

      <h4 className="mt-8 font-bold text-lg">INFORMATION WE COLLECT</h4>
      <p>We may collect personal information from users in a variety of ways in connection with activities, services, features or resources we make available on our Site.</p>

      <h4 className="mt-8 font-bold text-lg">PERSONAL INFORMATION</h4>
      <p>Users may visit our Site anonymously. We will collect personal identification information from users only if they voluntarily submit such information to us. Users can always refuse to supply personal information, except that it may prevent them from engaging in certain Site related activities and our being able to provide certain services to users and to interact with users, such as in an affiliate or advertiser relationship with us. For visitors to the Site who do not share any information with us, we collect only the domain name and IP address, but not the e-mail address of such visitors to our Site.</p>

      <h4 className="mt-8 font-bold text-lg">AFFILIATES AND ADVERTISERS</h4>
      <p>We may collect personal information when you (i) register on the Site, (ii) fill out forms or fields on the Site, (iii) complete an application for a product or service available through the Site; and (iv) communicate with us by email, mail, text, telephone or other electronic means. Personal information in this context may include: your name, email address, postal address, phone number, Messenger ID, social media account details, IP address, tax ID/social security number, and banking/financial information.</p>
      <p className="mt-4">We may also collect non-personal identification information about users whenever they interact with our Site. Non-personal identification information may include the browser name, the type of computer and technical information about users' means of connection to our Site, such as the operating system, the Internet service providers utilized and other similar information, your mobile device type, your device's unique identifier and your mobile network information.</p>

      <h4 className="mt-8 font-bold text-lg">OTHER USERS</h4>
      <p>For other users of the Site (non-affiliates and non-advertisers), we collect information such as IP addresses and information regarding your browser name, the type of computer and technical information about users' means of connection to our Site, such as the operating system, the Internet service providers utilized and other similar information, your mobile device type, your device's unique identifier and your mobile network information. We collect personal information if you provide information such as your name, e-mail or telephone number in the context of making an inquiry through our Site.</p>

      <h4 className="mt-8 font-bold text-lg">WEB BROWSER COOKIES</h4>
      <p>Our Site may use "cookies" to enhance user's experience. We use cookies to store visitors' preferences, record session information, such as recording user-specific information on what pages users access or visit, alert visitors to new areas that we think might be of interest to them when they return to our Site, record past activity at a Site in order to provide better service when visitors return to our Site, ensure that visitors are not repeatedly completing the same offer unless otherwise allowed, customize Web page content based on visitors' browser type or other information that the visitor sends.</p>
      <p className="mt-4">User's web browsers place cookies on their hard drive for record-keeping purposes and sometimes to track information about them. A user may choose to set their web browser to refuse cookies, or to alert you when cookies are being sent. If you do refuse cookies, please note that some parts of the Site may not function properly.</p>

      <h4 className="mt-8 font-bold text-lg">DO NOT TRACK</h4>
      <p>"Do-Not-Track" is an optional browser setting that allows you to express your preferences regarding tracking by advertisers and other third-parties. We do not currently respond to Do-Not-Track signals.</p>

      <h4 className="mt-8 font-bold text-lg">HOW WE USE THE INFORMATION WE COLLECT</h4>
      <p>The information we collect is used to improve the content of our Site, used to customize the content and/or layout of our Site for each individual visitor, used to notify users about updates to our Site, and marketing offers. More specifically, we may also use your information:</p>
      <p className="mt-4 font-bold">-To serve your requests and offer our services</p>
      <p className="mt-4 font-bold">-To improve customer service</p>
      <p style={{marginLeft:'1rem'}}>Information you provide helps us respond to your customer service requests, fulfill your requests, and support needs more efficiently.</p>
      <p className="mt-4 font-bold">-To personalize user experience</p>
      <p style={{marginLeft:'1rem'}}>We may use information individually or in the aggregate to understand how our users individually or as a group use the services and resources provided on our Site.</p>
      <p className="mt-4 font-bold">-To improve our Site</p>
      <p style={{marginLeft:'1rem'}}>We may use feedback you provide to improve our products and services.</p>
      <p className="mt-4 font-bold">-To send periodic emails, mailings, and contact you telephonically</p>
      <p style={{marginLeft:'1rem'}}>We may use your contact information to respond to your inquiries, questions, and/or other requests and to send you promotions or other offers that may be of interest to you</p>
      <p className="mt-4 font-bold">-To protect against certain activities</p>
      <p style={{marginLeft:'1rem'}}>We may use your information to protect our Site, our partners and affiliates, you, other users, and the public against potentially prohibited or illegal activities, including fraud.</p>
      <p className="mt-4 font-bold">-To fulfill legal requirements</p>
      <p style={{marginLeft:'1rem'}}>We may use your information to fulfill applicable legal requirements, such as responding to subpoenas seeking user information</p>
      <p className="mt-4 font-bold">-To conduct research</p>
      <p style={{marginLeft:'1rem'}}>We may use your information to conduct research and analysis for a variety of purposes, including to better understand our customers, to assist with our current and future service offerings, and to understand our website visitors better.</p>
      <p className="mt-4 font-bold">-To manage and protect our information technology infrastructure and security</p>
      <p style={{marginLeft:'1rem'}}>We may use your information to help manage, secure and protect the security of our Site.</p>
      <p className="mt-4 font-bold">-For any other purpose with your consent</p>
      <p style={{marginLeft:'1rem'}}>We may share with third parties the information we collect regarding IP addresses and information regarding browser name, the type of computer and technical information about users' means of connection to our Site, such as the operating system, the Internet service providers utilized and other similar information, your mobile device type, your device's unique identifier and your mobile network information.</p>

      <h4 className="mt-8 font-bold text-lg">OPTING-OUT</h4>
      <p>If you supply us with your e-mail address, you may receive periodic e-mails from us with information on new products and services or upcoming events. If you do not want to receive e-mails from us in the future, you may use the opt-out feature at the bottom of our email communications or let us know by sending us e-mail to: <a href="mailto:support@opinionuniverse.com" className="text-primary hover:text-red-600 transition-one">support@opinionuniverse.com</a>. However, we may still contact you concerning administrative or transactional matters.</p>
      <p className="mt-4">If you supply us with your postal address, you may receive periodic mailings from us with information on new products and services or upcoming events. If you do not wish to receive such mailings, please let us know by e-mailing us at <a href="mailto:support@opinionuniverse.com" className="text-primary hover:text-red-600 transition-one">support@opinionuniverse.com</a>.</p>
      <p className="mt-4">Persons who supply us with their telephone numbers may receive telephone contact from us with information regarding new products and services, upcoming events, and account verification. If you do not wish to receive such telephone calls, please let us know by e-mailing us at <a href="mailto:support@opinionuniverse.com" className="text-primary hover:text-red-600 transition-one">support@opinionuniverse.com</a> or by deleting your phone number within your publisher and/or advertiser account.</p>

      <h4 className="mt-8 font-bold text-lg">HOW WE SHARE THE INFORMATION WE COLLECT</h4>
      <p>We may share generic aggregated demographic information not linked to any personal information regarding visitors and users with our business partners, trusted affiliates and advertisers or any other party for any purposes including the purposes outlined above. In addition, we may use third party service providers to help us operate our business and the Site or administer activities on our behalf, such as sending out newsletters or surveys. In addition, we may share personal information:</p>
      <p className="mt-4">-To a buyer or other successor in the event of a merger, divestiture, restructuring, reorganization, dissolution or other sale or transfer of some or all of Opinion Universe's assets, whether as a going concern or as part of bankruptcy, liquidation, or similar proceeding, in which information held by Opinion Universe is among the assets transferred;</p>
      <p>-To fulfill any purpose or effect the action for which you provide the information;</p>
      <p>-To any third party with your consent;</p>
      <p>-To comply with any court order, law, legal process, including responding to any government or regulatory request;</p>
      <p>-To enforce or apply our terms of use and other agreements, including for collections purposes and disbursements; or</p>
      <p>-If we believe disclosure is necessary or appropriate to protect the rights, property, or safety of Opinion Universe, our customers or others. This includes exchanging information with other organizations for the purposes of fraud protection.</p>
      <p className="mt-4">Upon request we provide site visitors with access to information that we have collected and that we maintain about them.</p>

      <h4 className="mt-8 font-bold text-lg">HOW WE PROTECT YOUR INFORMATION</h4>
      <p>We adopt reasonable data collection, storage and processing practices and security measures to protect against unauthorized access, alteration, disclosure or destruction of your personal information, username, password, transaction information and data stored on our Site.</p>
      <p className="mt-4">Sensitive and private data exchange between the Site and its users happens over a SSL secured communication channel.</p>
      <p className="mt-4">You should note that the security of your personal information also depends on you. Please do not communicate any information to us through unsecured channels, such as when you are in public areas. Where we have provided you or you have chosen a password, access code, or similar security feature, you must keep the password, access code or security feature confidential. Please do not share your password with anyone. If you believe your password or account has been compromised, please contact us immediately at <a href="mailto:support@opinionuniverse.com" className="text-primary hover:text-red-600 transition-one">opinionuniverse.com</a>.</p>
      <p className="mt-4">Please note that the transmission of information via the Internet or other means of communication is not completely secure. Although we take reasonable measure to secure your information, we cannot guarantee the security of your information transmitted to our Site or through other means of communication. Any transmission of information is at your own risk. We are not responsible for the circumvention of any privacy setting or security measures contained on any of our systems, including but not limited to our Site.</p>

      <h4 className="mt-8 font-bold text-lg">INDIVIDUAL RIGHTS</h4>
      <p>Under the General Data Protection Regulation (GDPR), individuals (also known as end users or data subjects) have the right to access, correct, and export their personal data. This includes the right to erasure and the right to be forgotten. The right to erase and/or to be forgotten will be processed within 30 days as stated in the GDPR regulations. To request your personal data to be corrected or deleted, you may send us an email at <a href="mailto:support@opinionuniverse.com" className="text-primary hover:text-red-600 transition-one">support@opinionuniverse.com</a>.</p>
      <p className="mt-4">Please note we may not accommodate a request to change information if we believe the change would violate any law or legal requirement or cause the information to be incorrect or misleading.</p>

      <h4 className="mt-8 font-bold text-lg">CHILDREN UNDER 18</h4>
      <p>Our Site and products or services available through this Site are not intended for children under 18 years-old. We do not knowingly solicit data online from or market online to children under 18 years-old. If we knowingly receive a child's personally identifiable information, we will immediately delete it from our system. If you are the parent or legal guardian of a child under 18 years old and you believe we have received personal information from your child, please contact us at <a href="mailto:support@opinionuniverse.com" className="text-primary hover:text-red-600 transition-one">support@opinionuniverse.com</a>.</p>

      <h4 className="mt-8 font-bold text-lg">LINKS TO THIRD PARTY WEBSITES</h4>
      <p>The Site may include links to other websites or mobile applications whose privacy practices may differ from ours. We are not responsible for any practices employed on third-party websites or applications, including the information and content contained on the website or application. If you submit information to a third-party website or application, your information is governed by the third party's privacy policy. We encourage you to carefully read the privacy policy of any website or application you visit, access or use.</p>

      <h4 className="mt-8 font-bold text-lg">ONWARD TRANSFERS</h4>
      <p>To effectively serve the needs of our clients, Opinion Universe may need to share that data with certain third parties or sub-processors. In such instances, Opinion Universe will ensure that any third-party agents that it engages to process personal data does so in a manner that is consistent with the Privacy Shield Principles.</p>

      <h4 className="mt-8 font-bold text-lg">EU-U.S. PRIVACY SHIELD FRAMEWORK</h4>
      <p>Opinion Universe complies with the EU-U.S. Privacy Shield Framework as set forth by the U.S. Department of Commerce regarding the collection, use, and retention of personal information transferred from the European Union to the United States. If there is any conflict between the terms in this privacy policy and the Privacy Shield Principles, the Privacy Shield Principles shall govern. To learn more about the Privacy Shield program, please visit https://www.privacyshield.gov/.</p>
      <p className="mt-4">In compliance with the Privacy Shield Principles, Opinion Universe commits to resolve complaints about our collection or use of your personal information. EU individuals with inquiries or complaints regarding our Privacy Shield policy should first contact Opinion Universe at: <a href="mailto:support@opinionuniverse.com" className="text-primary hover:text-red-600 transition-one">support@opinionuniverse.com</a></p>
      <p className="mt-4">Opinion Universe has further committed to cooperate with the panel established by the EU data protection authorities (DPAs) with regard to unresolved Privacy Shield complaints concerning data transferred from the EU.</p>

      <h4 className="mt-8 font-bold text-lg">CHANGES TO THIS PRIVACY POLICY</h4>
      <p>Opinion Universe has the discretion to update this Privacy Policy at any time. When we do, we will revise the updated date at the bottom of this page. In the event that we modify this Privacy Policy, we will communicate these changes to you by posting them on this Website and/or by notifying you via e-mail prior to the change becoming effective in the event of any substantive or material changes. We encourage users to frequently check this page for any changes to stay informed about how we are helping to protect the personal information we collect. You acknowledge and agree that it is your responsibility to review this Privacy Policy periodically and to review our emails regarding substantive or material modifications.</p>

      <h4 className="mt-8 font-bold text-lg">YOUR ACCEPTANCE OF THESE TERMS</h4>
      <p>By using this Site, you signify your acceptance of this Policy. If you do not agree to this Policy, please do not use our Site. Your continued use of the Site following the posting of changes to this Policy will be deemed your acceptance of those changes.</p>

      <h4 className="mt-8 font-bold text-lg">CONTACT INFORMATION</h4>
      <p>To contact us by e-mail, please contact us at <a href="mailto:support@opinionuniverse.com" className="text-primary hover:text-red-600 transition-one">support@opinionuniverse.com</a>.</p>

      <h4 className="mt-8 font-bold text-lg">DPO (DATA PROTECTION OFFICER)</h4>
      <p>In addition and in line with new GDPR compliance guidelines going into effect on November 19, 2022, Opinion Universe has assigned the role of DPO (Data Protection Officer) to the below individual.</p>
      <p className="mt-4">Name: Rohan Gupta</p>
      <p>Email: <a href="mailto:dpo@opinionuniverse.com" className="text-[#ff5300]">dpo@opinionuniverse.com</a></p>

      <h4 className="mt-8 font-bold text-lg">EFFECTIVE DATE: November 6th, 2024</h4>


    </div>

  </main>
  )
}

export default Privacy