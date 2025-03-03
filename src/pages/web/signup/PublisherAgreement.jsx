import { useRef } from "react";
import NextPreviousBtns from "./NextPreviousBtns";
import html2pdf from "html2pdf.js";
import { useSignupStepFourMutation } from "../../../services/publisher/signup";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import Loading from "../../../components/Loading";
import { nextStep } from "../../../features/web/stepperSlice";


const PublisherAgreement = () => {
  const sectionRef = useRef(null);
  const [signupStepFour, {isLoading}] = useSignupStepFourMutation();
  const { userDetails } = useSelector((store) => store.publisherSignup);

  const dispatch = useDispatch();

  const generatePDF = () => {
    const element = sectionRef.current;
    const opt = {
      margin: 1,
      filename: 'Publisher_Agreement.pdf',
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
    };
    
    html2pdf().from(element).set(opt).outputPdf('blob').then( async(pdfBlob) => {
      const formData = new FormData();
      
      formData.append('email_address', userDetails.email_address);
      formData.append('agreement', pdfBlob, 'Publisher_Agreement.pdf');

      try {
        const response = await signupStepFour(formData).unwrap();
        dispatch(nextStep());
        toast.success(response.message);
      } catch (error) {
        toast.error(error);
        console.error("Error during signup:", error);
      }
    });
  };

  if (isLoading) {
    return <Loading />
  }

  return (
    <div>
      <div ref={sectionRef} id="section_agreement" className="progress_section">
        <h1 className="text-center">PUBLISHER AGREEMENT</h1>

        <p>
          This Agreement (the “Agreement”), is entered into and made effective
          as of <span className="REGISTERATION_DATE">2024-08-06 03:47:39</span>{" "}
          (the “Effective Date”), by and between:
        </p>

        <p>
          OTMR SURVEY (OPC) PVT LTD., a private company duly incorporated under
          the laws of India (registration no. U74999BR2022OPC060847), with its
          address at SONAILI KATIHAR MOR BIHAR KANTIYA TOLA NEAR ABC PUBLIC
          SCHOOL WARD NO 13 - PC 855114 ("Company"), of the one part;
        </p>

        <p>And</p>

        <p>
          <span className="COMPANY_OR_WEBSITE"></span>., a private company duly
          incorporated under the laws of{" "}
          <span className="REGISTERATION_COUNTRY_SELECTION">Pakistan</span>{" "}
          (registration no.{" "}
          <span className="COMPANY_REGISTERATION_NUMBER"></span>) with its
          address at <span className="REGISTERATION_ADDRESS">Address</span>{" "}
          ("Publisher"), of the other part; (Hereinafter collectively referred
          to as "the Parties" and individually as a "Party")
        </p>

        <p>
          <span className="mr_30">Whereas:</span> Company provides, among other
          services, a service that enables web users to obtain virtual currency,
          which may be used for various websites, online games, social
          applications, social networks, and other similar online applications
          by either earning (by completing offers) or purchasing such virtual
          currency; and
        </p>

        <p>
          <span className="mr_30">Whereas:</span>Publisher desires to appoint
          the Company, on a non-exclusive basis, for the purpose of providing
          the Service as defined hereunder, in accordance with the terms and
          conditions set forth below, and the Company desires to accept
          Publisher’s appointment.
        </p>

        <p>
          NOW, THEREFORE, in consideration of the mutual agreements contained
          herein, and upon the terms and subject to the conditions hereinafter
          set forth, the Parties do hereby agree as follows:
        </p>

        <h2>Definitions</h2>
        <table>
          <tbody>
            <tr>
              <th>Term</th>
              <th>Definition</th>
            </tr>
            <tr>
              <td>"Publisher Application"</td>
              <td>
                Means a website and/or application and/or other virtual space
                provided, owned, or controlled by Publisher.
              </td>
            </tr>
            <tr>
              <td>"User"</td>
              <td>
                Means any individual engaging with the Publisher Application.
              </td>
            </tr>
            <tr>
              <td>"User Data"</td>
              <td>
                Means any data provided by Users to either Party (or its
                affiliates) in connection with an Offer.
              </td>
            </tr>
            <tr>
              <td>"PII"</td>
              <td>
                Means any information relating to an identified or identifiable
                specific individual.
              </td>
            </tr>
            <tr>
              <td>"Profile Data"</td>
              <td>
                Means demographic and other similar data provided by a User to
                either Party (excluding any data considered PII).
              </td>
            </tr>
            <tr>
              <td>"Company Content"</td>
              <td>
                Means text, information, branding, and/or other material
                provided by Company to Publisher for use in connection with the
                Service.
              </td>
            </tr>
            <tr>
              <td>"Company Client"</td>
              <td>Means any individual or entity providing an Offer.</td>
            </tr>
            <tr>
              <td>"Service"</td>
              <td>
                Means Company's service which enables a User to complete an
                Offer.
              </td>
            </tr>
            <tr>
              <td>"Offer"</td>
              <td>
                Means an offer from a Company Client that is made available to
                Users on or through the Service.
              </td>
            </tr>
            <tr>
              <td>"VC"</td>
              <td>
                Means the virtual currency Publisher provides to Users,
                including, but not limited to, awards made in connection with a
                Transaction.
              </td>
            </tr>
            <tr>
              <td>"Action"</td>
              <td>
                Means any User action linked to an Offer, including, but not
                limited to, any registration, form submission, response, or
                other action specified by the Company Client.
              </td>
            </tr>
            <tr>
              <td>"Transaction"</td>
              <td>
                Means the occurrence of a User completing an Offer and taking
                all relevant actions and/or meeting all requirements established
                by the Company Client with respect to said Offer.
              </td>
            </tr>
            <tr>
              <td>"Exchange Rate"</td>
              <td>
                Means a representation, set, if not agreed otherwise by both
                Parties, by the Company Client, of the amount of VC that can be
                obtained by a User for each U.S. Dollar payable to Publisher.
              </td>
            </tr>
            <tr>
              <td>"Gross Monthly Revenue"</td>
              <td>
                Means the total revenue generated by Transactions during a
                calendar month, based solely on data recorded by Company.
              </td>
            </tr>
            <tr>
              <td>"Payout"</td>
              <td>
                Means the Gross Monthly Revenue paid by Company to Publisher, in
                accordance with the terms of this Agreement, derived from the
                accumulated number of Transactions and according to the Exchange
                Rate.
              </td>
            </tr>
            <tr>
              <td>"Fraudulent Activity"</td>
              <td>
                Means any activity, including, but not limited to, the use of
                any spyware, proxy servers, program, robot, redirects, or any
                automated and/or artificial and/or fraudulent methods designed
                to appear like an individual, real live person performing a
                Payout generating event.
              </td>
            </tr>
            <tr>
              <td>"Dashboard"</td>
              <td>
                Means an online element of the Service that enables managing and
                monitoring aspects of the Service, including, but not limited
                to, real-time daily aggregating and reporting of transactions
                and support tools.
              </td>
            </tr>
          </tbody>
        </table>

        <h2>Implementation</h2>
        <ol>
          <li>
            Company shall provide Publisher with the Service, including Company
            Content, in order to enable Publisher to make Offers available to
            Users via the Publisher Application.
          </li>
          <li>
            During the term of this Agreement and for the purposes of this
            Agreement only, Company will integrate and optimize the platform
            used, to publish Offers on the Publisher Application.
          </li>
          <li>
            Publisher may log in to the Dashboard to monitor information
            relating to Transactions.
          </li>
          <li>
            User and/or Publisher support – Company will respond to User's
            inquiries relating to Transactions made via the Service and provide
            technical support to Publisher, according to its policies and
            regulations.
          </li>
          <li>
            Territory – Service included in this Agreement is not geographically
            restricted.
          </li>
        </ol>

        <h2>Representation and warranties</h2>
        <ol>
          <li>
            Each party represents, warrants, and covenants that:
            <ol type="a">
              <li>
                It has full power to execute and deliver this Agreement and to
                perform its obligations hereunder, and all necessary corporate
                and other action has been taken to authorize the execution and
                delivery of this Agreement and the performance of such
                obligations.
              </li>
              <li>
                The execution of this Agreement shall not infringe on any third
                party’s intellectual property rights.
              </li>
              <li>
                It will ensure that any confidential information or trade
                secrets or any intellectual property rights of any other person
                or entity are not used without their permission.
              </li>
              <li>
                It shall comply with all applicable international, state, and
                local laws and government rules and regulations and shall use
                only legitimate and ethical business practices in connection
                with this Agreement.
              </li>
              <li>
                It shall maintain, display to Users, and abide by, a privacy
                policy that complies with all applicable laws and regulations
                with respect to the collection, use, and transfer of User Data,
                including but not limited to any restrictions and/or regulations
                regarding PII and/or Profile Data. Party's failure to maintain
                and comply with said policy shall constitute a material breach
                of this Agreement.
              </li>
              <li>
                It will ensure that any of its systems and/or access it may have
                to systems of the other Party (including affiliates) will not
                impair the integrity and availability of such systems and will
                not deliver any (i) viruses, worms, time bombs, trojan horses or
                other harmful, malicious, or destructive code; and (ii) software
                disabling devices, time-out devices, counter devices, and
                devices intended to collect data regarding usage or related
                statistics without the prior written authorization of the other
                Party.
              </li>
              <li>
                It will not promote or contain content that is illegal, harmful,
                threatening, defamatory, obscene, sexually explicit, harassing,
                promotes violence and/or discrimination, and/or illegal
                activities of any kind.
              </li>
              <li>
                It shall be responsible for its own compliance with any
                applicable data protection laws and regulations.
              </li>
              <li>
                Offers and/or Publisher Application may include links to other
                websites or resources that either Party has no control over and
                is not responsible or liable for such third-party's content,
                products, advertising, or availability.
              </li>
            </ol>
          </li>
        </ol>

        <h2>Payout Terms</h2>
        <ol>
          <li>
            Payout will be made within thirty (30 or 7 or 15 or 45) days after
            the end of each calendar month, for Transactions occurring during
            such month. Publisher will provide Company with a valid invoice.
          </li>
          <li>Payout will be done in USD, via PayPal or bank transfer.</li>
          <li>
            Minimum Payout - It is agreed that any monthly Payout, that will not
            reach a minimum threshold as mentioned in the terms and conditions,
            will be added to the Payout of the following month.
          </li>
          <li>
            Fraudulent Activity related chargeback and/or deduction – Company
            will have the right, in its full discretion, to deduct and/or
            chargeback Payouts resulting from Fraudulent Activity.
          </li>
          <li>
            Payout is inclusive of all applicable taxes excluding value-added
            tax, whenever applicable under Indian law, which will be added to
            any Payout. Publisher is responsible to assess, collect, report, or
            remit the correct tax, regarding the Payout, to the relevant tax
            authority in its jurisdiction.
          </li>
          <li>
            Except for the Payout, Publisher will not be entitled to other
            payments, reimbursements, royalties, or expenses unless otherwise
            agreed in writing by the Parties. The Payout constitutes the entire
            payment due to Publisher under this Agreement, and Publisher shall
            not be entitled to any payments (including any reimbursement) other
            than those contained herein or specifically agreed in writing by
            Company.
          </li>
        </ol>

        <h2>Indemnification</h2>
        <ol>
          <li>
            Each Party (in this article, "Indemnifying Party") shall defend,
            indemnify, protect and hold harmless the Other Party (in this
            article, "Injured Party"), and each of their officers, employees and
            agents from and against any and all claims, losses, demands,
            attorneys’ fees, expenses, costs, damages, judgments, liabilities,
            causes of action, obligations or suits resulting from:
            <ol type="a">
              <li>
                Any actual or alleged breach of any representation, warranty or
                other provision of this agreement by the Indemnifying Party or
                its personnel.
              </li>
              <li>
                Any actual or alleged infringement of any third party's
                Intellectual Property rights.
              </li>
              <li>
                Any negligent act or omission or willful misconduct, dishonesty
                or fraud of the Indemnifying Party or its personnel. The
                indemnifying Party's obligation to indemnify the Injured Party
                shall only apply in case the Injured Party:
                <ol type="i">
                  <li>
                    Has given the Indemnifying Party prompt written notice of
                    any third-party claim.
                  </li>
                  <li>
                    Cooperates reasonably with the Indemnifying Party in
                    connection with the defence and settlement of such claim.
                  </li>
                  <li>
                    Shall not settle any such third-party claim without the
                    Indemnifying Party's prior written approval.
                  </li>
                </ol>
              </li>
            </ol>
          </li>
        </ol>

        <h2>Confidentiality</h2>
        <ol>
          <li>
            Mutual NDA - The Parties will enter into a "Mutual Non-Disclosure
            Agreement" (the "NDA") which is incorporated herein as Exhibit A.
            During the term of this Agreement, any confidential information
            disclosed shall be governed under the terms of the NDA. The NDA and
            the Parties' obligations, accordingly, shall remain in effect with
            respect to the confidential information exchanged under this
            Agreement throughout the term of this Agreement and thereafter as
            set forth in the NDA.
          </li>
          <li>
            Publicity - Neither Party will use the other Party's name, logo, or
            trademarks or issue public announcements or press releases, make any
            statements, or confirm or comment on any information, public or
            otherwise, concerning the other Party's business, or the existence
            or subject matter of this Agreement.
          </li>
        </ol>

        <h2>Ownership and Licensing</h2>
        <ol>
          <li>
            Company's Ownership - As between Company and Publisher, Company
            shall retain sole and exclusive ownership of all rights, title, and
            interest, in and to the Service (except for any of Publisher's
            content or Offers included therein), including, but not limited to
            all software, information, data, documents, know-how, methods,
            processes, hardware and other intellectual property rights that are
            provided or used by Company in connection with the Service,
            including all intellectual property rights related thereto.
          </li>
          <li>
            Publisher's Ownership - As between Company and Publisher, Publisher
            shall retain sole and exclusive ownership of all rights, title, and
            interest, in and to the Publisher Application (except for any Offer
            and/or Company Content included therein), including, but not limited
            to all software, information, data, documents, know-how, methods,
            processes, hardware and other intellectual property rights related
            thereto.
          </li>
        </ol>

        <h2>Liability</h2>
        <ol>
          <li>
            EXCEPT FOR BREACH OF ARTICLES 17-18, BREACH OF ARTICLES 19-20,
            BREACH OF ARTICLE 7.1, BREACH OF ARTICLES 7.2-7.7, AND THE PARTIES
            OBLIGATIONS UNDER ARTICLE 16, IN NO EVENT WILL EITHER PARTY BE
            LIABLE FOR ANY SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL,
            EXEMPLARY OR PUNITIVE DAMAGES, WHETHER SUCH DAMAGES ARE BASED ON
            CONTRACT, TORT, STATUTE, IMPLIED DUTIES OR OBLIGATIONS, OR OTHER
            LEGAL THEORY, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGES. IN
            THE EVENT THAT EITHER PARTY IS FOUND LIABLE FOR DAMAGES IN
            CONNECTION WITH THIS AGREEMENT, ITS TOTAL LIABILITY SHALL NOT EXCEED
            THE TOTAL PAYOUT ACTUALLY PAID UNDER THIS AGREEMENT.
          </li>
        </ol>

        <h2>Term and Termination</h2>
        <ol>
          <li>
            The term of this Agreement will begin on the Effective Date and will
            remain in effect until terminated in accordance with this Agreement.
          </li>
          <li>
            Termination for convenience - Either Party may terminate this
            Agreement for its convenience, without liability at any time, upon
            thirty (30) days written notice to the other Party.
          </li>
          <li>
            Termination for cause - Each Party may terminate this Agreement due
            to a breach of the other Party, which was not cured within 30 days
            from receipt of notice thereto (to the extent such breach can be
            cured), without derogating its right to seek and obtain all remedies
            available to it in law or in equity.
          </li>
          <li>
            Company may terminate this Agreement immediately and without notice,
            upon discovery of Fraudulent Activity.
          </li>
          <li>
            In addition, either party may terminate this Agreement if the other
            party seeks protection under any bankruptcy, receivership, trust
            deed, creditors arrangement, or comparable proceeding.
          </li>
          <li>
            Payment Upon Termination – In the event of termination for whatever
            reason, Company will pay Publisher the undisputed Payout due and
            payable to Publisher through the date of termination, regardless of
            whether such Payout reaches the Minimum Payout.
          </li>
        </ol>

        <h2>Upon termination or expiration</h2>
        <ol>
          <li>
            Upon termination or expiration of this Agreement, whichever occurs
            first, each Party shall promptly return or destroy and erase from
            all its systems all originals and copies of all documents,
            materials, and other expressions in any form or medium of
            Confidential Information and materials provided by the other Party.
          </li>
        </ol>

        <h2>Non-Exclusive Relationship</h2>
        <ol>
          <li>
            Each party expressly reserves the right to contract with other third
            parties to provide or acquire Services similar or identical to
            Services provided under this Agreement.
          </li>
        </ol>

        <h2>Mutual Non-Solicitation</h2>
        <ol>
          <li>
            During the term of the Agreement and for a period of 12 months
            thereafter, neither Party will, either directly or indirectly
            (whether through its respective employees, independent contractors,
            consultants, or otherwise), employ or engage, or solicit for
            employment or engagement, any employee, independent contractor,
            consultant, agent, or representative of the other Party.
          </li>
        </ol>

        <h2>Assignability</h2>
        <ol>
          <li>
            Publisher may not assign or transfer this Agreement or any rights or
            obligations hereunder, without the prior written consent of Company.
            Company shall not assign or transfer this Agreement or any rights or
            obligations hereunder, without providing a prior written notice to
            the Publisher.
          </li>
        </ol>

        <h2>Applicable Law and jurisdiction</h2>
        <ol>
          <li>
            It is hereby agreed between the parties that the laws of the State
            of India shall apply to this Agreement and that the sole and
            exclusive place of jurisdiction in any matter arising out of or in
            connection with this Agreement shall be the authorized New Delhi
            Court.
          </li>
        </ol>

        <h2>Entirety of the Agreement</h2>
        <ol>
          <li>
            This Agreement constitutes the full and complete statement of the
            agreement of the Parties with respect to the subject matter hereof
            and supersedes all prior agreements, representations, warranties,
            understandings, relationships, whether written or oral, between the
            Parties, with respect to the subject matter hereof.
          </li>
        </ol>

        <h2>Amendments</h2>
        <ol>
          <li>
            Changes or modifications to this Agreement may not be made orally,
            but only by a written amendment signed by both Parties.
          </li>
        </ol>

        <h2>General</h2>
        <ol>
          <li>
            This Agreement shall not be construed to create a partnership, joint
            venture, or the relationship of principal and agent, employer, and
            employee between the parties.
          </li>
          <li>
            The waiver of any right herein contained by either Party shall not
            be construed as a waiver of the same right at a future date or as a
            waiver of any other right herein contained.
          </li>
          <li>
            The article headings used in this Agreement are for convenience of
            reference only and will not affect the interpretation hereof. Unless
            the context otherwise requires, as used in this Agreement, all terms
            used in the singular will be deemed to refer to the plural as well,
            and vice versa. As used in this Agreement, the word “including” is
            not a word of limitation.
          </li>
          <li>
            In the event that any provision of this Agreement shall be
            determined to be illegal or unenforceable, that provision will be
            limited or eliminated to the minimum extent necessary so that this
            Agreement shall otherwise remain in full force and effect and
            enforceable.
          </li>
          <li>
            The parties may execute this Agreement in counterparts. Each
            counterpart shall constitute an original document, and all
            counterparts shall constitute one and the same agreement.
          </li>
        </ol>

        <h2>Notices</h2>
        <ol>
          <li>
            All notices or other communications that either Party must make to
            the other shall be made in writing and shall be understood to have
            been done correctly if delivered by hand, mail, email, or facsimile
            and addressed to the Party at the address contained in this
            Agreement or such other address as shall have been notified to the
            other for the purposes of this Agreement; Any notice given by mail
            shall be deemed given upon the expiration of five (5) days after
            mailing and in proving such mailing it shall be sufficient to show
            that the envelope containing the notice was properly addressed and
            posted as an airmail or first class pre-paid letter.
          </li>
          <li>
            Any notice given by facsimile shall be deemed to have been given at
            midnight (in the country of dispatch) on the date on which it was
            dispatched.
          </li>
          <li>
            E-mail correspondence shall constitute a notice under this
            Agreement, provided that the receipt of such e-mail by the recipient
            can be reasonably proved by the sender.
          </li>
        </ol>

        <p>
          In witness whereof, the Parties hereto, each by a duly authorized
          officer, have caused this Agreement to be executed on the last date
          written below.
        </p>

        <div className="flex flex-wrap">
          <div
            className="mt-[20px] mx-auto sm:w-[40%] w-[75%] h-[100px]"
            style={{ borderTop: "1px solid black" }}
          >
            <p className="mt-4">OTMR SURVEY (OPC) PVT LTD</p>
          </div>
          <div
            className="mt-[20px] mx-auto sm:w-[40%] w-[75%] h-[100px]"
            style={{ borderTop: "1px solid black" }}
          >
            <p className="mt-4">
              <span className="COMPANY_OR_WEBSITE"></span>
            </p>
          </div>
          <div
            className="mb-[20px] mx-auto sm:w-[40%] w-[75%] h-[100px]"
            style={{ borderBottom: "1px solid black" }}
          >
            <p>Authorized Representative Signature:</p>
          </div>
          <div
            className="mt-[20px] mx-auto sm:w-[40%] w-[75%] h-[100px]"
            style={{ borderBottom: "1px solid black" }}
          >
            <p>Authorized Representative Signature:</p>
          </div>
        </div>

        <h1>EXHIBIT A</h1>
        <h1>MUTUAL NON-DISCLOSURE AGREEMENT</h1>
        <p>
          This Agreement (the “Agreement”), is entered into and made effective
          as of <span className="REGISTERATION_DATE">2024-08-06 03:47:39</span>{" "}
          (the “Effective Date”), by and between:
        </p>
        <p>
          OTMR SURVEY (OPC) PVT LTD., a private company duly incorporated under
          the laws of India (registration no. U74999BR2022OPC060847), with its
          address at SONAILI KATIHAR MOR BIHAR KANTIYA TOLA NEAR ABC PUBLIC
          SCHOOL WARD NO 13 - PC 855114 ("Company"), of the one part;
        </p>
        <p>And</p>
        <p>
          <span className="COMPANY_OR_WEBSITE"></span>., a private company duly
          incorporated under the laws of{" "}
          <span className="REGISTERATION_COUNTRY_SELECTION">Pakistan</span>{" "}
          (registration no.{" "}
          <span className="COMPANY_REGISTERATION_NUMBER"></span>) with its
          address at <span className="REGISTERATION_ADDRESS">Address</span>{" "}
          ("Publisher"), of the other part; (Hereinafter collectively referred
          to as "the Parties" and individually as a "Party")
        </p>
        <p>
          <span className="mr_30">Whereas:</span> Company provides, among other
          services, a service that enables web users to obtain virtual currency,
          which may be used for various websites, online games, social
          applications, social networks, and other similar online applications
          by either earning (by completing offers) or purchasing such virtual
          currency; and
        </p>
        <p>
          <span className="mr_30">Whereas:</span>Publisher desires to appoint
          the Company, on a non-exclusive basis, for the purpose of providing
          the Service as defined hereunder, in accordance with the terms and
          conditions set forth below, and the Company desires to accept
          Publisher’s appointment.
        </p>
        <p>
          NOW, THEREFORE, in consideration of the mutual agreements contained
          herein, and upon the terms and subject to the conditions hereinafter
          set forth, the Parties do hereby agree as follows:
        </p>
        <ol>
          <li>
            <h2>Confidential Information</h2>
            <p>
              For the purpose of this Agreement “Confidential Information” means
              any and all information, disclosed by one party (the “Disclosing
              Party”) to the other party (the “Receiving Party”), whether in
              oral or in written form, including but not limited to
              documentation, scientific, designs, software, prototypes, product
              descriptions, technical or business information, ideas,
              discoveries, inventions, specifications, formulas, processes,
              programs, plans, drawings, models, network configuration and
              rights-of-way, requirements, standards, financial and
              non-financial data, marketing, trade secrets, know-how, customer
              lists, prices, as well as any and all intellectual and industrial
              property rights contained therein and/or in relation thereto;
              provided however, that Confidential Information shall not include
              information which:
            </p>
            <ol>
              <li>
                is or becomes lawfully in the public domain other than through a
                breach of any non-disclosure agreement or any a confidentiality
                obligation,
              </li>
              <li>
                was known to the Receiving Party prior to the disclosure, as
                evidenced by its business records,
              </li>
              <li>
                was independently developed by or for the Receiving Party
                without reference to or use of Confidential Information received
                from the Disclosing Party,
              </li>
              <li>
                was lawfully obtained by the Receiving Party from a third party
                without violation of a confidentiality obligation,
              </li>
              <li>
                The Disclosing Party agrees in writing that it may be disclosed
                by the Receiving Party. The Receiving Party shall have the
                burden of proving that any of the above exceptions apply by
                means of documentary evidence available at the time Receiving
                Party claims the exception first became applicable.
              </li>
            </ol>
          </li>
          <li>
            <h2>Nondisclosure Obligations</h2>
            <ol>
              <li>
                <h3>2.1 Confidential Information Use</h3>
                <p>
                  Confidential Information of a Disclosing Party shall be used
                  by the Receiving Party solely for the purpose of the agreement
                  to which this non-disclosure agreement is annexed and shall
                  not be used for any other purpose. Each party shall hold the
                  other party’s Confidential Information in strictest confidence
                  and shall not disclose the other party’s Confidential
                  Information without the prior written consent of such other
                  party, which consent may be withheld at such other party’s
                  sole discretion. Each party may disclose the other party’s
                  Confidential Information to such party’s employees on a
                  need-to-know basis. Each party agrees to take all reasonable
                  precautions to protect the Confidential Information of the
                  other party from falling into the public domain or the
                  possession of persons other than those persons authorized to
                  have any such Confidential Information according to this
                  Agreement, which precautions shall include the highest degree
                  of care that such party utilizes to protect its own
                  information of a similar nature, but in no event less than a
                  reasonable degree of care.
                </p>
              </li>
              <li>
                <h3>2.2 Required Disclosure</h3>
                <p>
                  Nothing in this Agreement shall prohibit either party from
                  disclosing Confidential Information of the other party if
                  legally required to do so by judicial or governmental order or
                  in a judicial or governmental proceeding (“Required
                  Disclosure”), provided that the discloser then shall:
                </p>
                <ol>
                  <li>
                    give the other party prompt notice of such Required
                    Disclosure prior to disclosure;
                  </li>
                  <li>
                    cooperate with the other party in the event that the other
                    party elects to contest such disclosure or seek a protective
                    order with respect thereto, and/or
                  </li>
                  <li>
                    in any event only disclose the exact Confidential
                    Information, or portion thereof, specifically requested by
                    the Required Disclosure.
                  </li>
                </ol>
              </li>
            </ol>
          </li>
          <li>
            <h2>Ownership</h2>
            <p>
              All Confidential Information of a Disclosing Party is and shall
              remain the property of the Disclosing Party. Nothing contained in
              this Agreement shall be construed as granting or conferring any
              rights by license or otherwise, either express, implied or by
              estoppel, to any Confidential Information of a Disclosing Party,
              or under any patent, copyright, trademark or trade secret of the
              Disclosing Party.
            </p>
          </li>
          <li>
            <h2>Disclaimer of Warranties</h2>
            <p>
              ALL CONFIDENTIAL INFORMATION FURNISHED UNDER THIS AGREEMENT IS
              PROVIDED BY THE DISCLOSING PARTY “AS IS”. NEITHER PARTY MAKES ANY
              WARRANTIES, EXPRESS OR IMPLIED, REGARDING THE ACCURACY,
              COMPLETENESS, PERFORMANCE, MERCHANTABILITY, FITNESS FOR USE, OR
              OTHER ATTRIBUTES OF ITS RESPECTIVE CONFIDENTIAL INFORMATION.
            </p>
          </li>
          <li>
            <h2>Return of Confidential Information</h2>
            <p>
              Immediately upon (i) request by the Disclosing Party at any time,
              or (ii) the termination of this Agreement, the Receiving Party
              shall return to the Disclosing Party all copies or extracts of the
              Disclosing Party’s Confidential Information, in any medium and
              upon the Disclosing Party’s request to certify in writing by an
              authorized officer of the Receiving Party, the destruction of the
              same to the Disclosing Party, except for one archival copy that
              may be retained by the Receiving Party's legal counsel to monitor
              compliance with the terms of this agreement only.
            </p>
          </li>
          <li>
            <h2>Assignment and Transfer</h2>
            <p>
              Neither party may assign or transfer this Agreement or any of its
              rights hereunder or delegate any of its obligations hereunder
              (whether by merger, operation of law or in any other manner)
              without the prior written consent of the other party, which
              consent may be withheld at such party’s sole discretion. Subject
              to the foregoing, this Agreement shall inure to the benefit of and
              be binding upon the parties, their permitted successors and
              permitted assigns.
            </p>
          </li>
        </ol>
        <h1>Non-Disclosure Agreement</h1>
        <ol start="7">
          <li>
            <h2>Non-Limitation of Rights</h2>
            <p>Nothing contained in this Agreement shall be construed:</p>
            <ol>
              <li>
                to limit either party’s right to independently develop or
                acquire products without the use or benefit of the other party’s
                Confidential Information,
              </li>
              <li>
                as obligating either party to purchase or provide products from
                or to the other party,
              </li>
              <li>
                to require either party to disclose or receive Confidential
                Information of the other party.
              </li>
            </ol>
            <p>
              Nothing in this Agreement shall be construed to require either
              party to negotiate or enter into any business transaction with the
              other party and any such business transaction shall be governed
              solely by its applicable written agreement entered into by the
              parties if, when and as executed by the parties.
            </p>
          </li>
          <li>
            <h2>Independent Contractors</h2>
            <p>
              The parties are independent contractors. Nothing in this Agreement
              or in the activities contemplated by the parties hereunder shall
              be deemed to create an agency, partnership, employment or joint
              venture relationship between the parties. Each party shall be
              deemed to be acting solely on its own behalf and has no authority
              to incur obligations or perform any acts or make any statements on
              behalf of the other party. Neither party shall represent to any
              person or permit any person to act upon the belief that it has any
              such authority from the other party.
            </p>
          </li>
          <li>
            <h2>Notices</h2>
            <p>
              All notices or other communications that either Party must make to
              the other shall be made in writing and shall be understood to have
              been done correctly if delivered by hand, mail, email, or
              facsimile and addressed to the Party at the address contained in
              this Agreement or such other address as shall have been notified
              to the other for the purposes of this Agreement; Any notice given
              by mail shall be deemed given upon the expiration of five (5) days
              after mailing and in proving such mailing it shall be sufficient
              to show that the envelope containing the notice was properly
              addressed and posted as an airmail or first class pre-paid letter.
              Any notice given by facsimile shall be deemed to have been given
              at midnight (in the country of dispatch) on the date on which it
              was dispatched. E-mail correspondence shall constitute a notice
              under this Agreement, provided that the receipt of such e-mail by
              the recipient can be reasonably proved by the sender.
            </p>
          </li>
          <li>
            <h2>Applicable Law and Dispute Resolution</h2>
            <p>
              This Agreement and any matters that are connected directly and/or
              indirectly to it, shall be governed, construed and interpreted
              according to the laws of India, without regard to the rules
              pertaining to conflicts of laws. Any dispute related to this
              Agreement shall be settled exclusively in the venue of the
              competent court of Delhi, India.
            </p>
          </li>
          <li>
            <h2>Equitable Relief</h2>
            <p>
              Each party acknowledges and agrees that due to the unique nature
              of the Disclosing Party’s Confidential Information, there can be
              no adequate remedy at law for any breach of its obligations
              hereunder, that any such breach may allow the Receiving Party or
              third parties to unfairly compete with the Disclosing Party
              resulting in irreparable harm to the Disclosing Party and,
              therefore, that upon any such breach or any threat thereof, the
              Disclosing Party shall be entitled to appropriate equitable relief
              in addition to whatever remedies it might have at law. The
              Receiving Party will notify the Disclosing Party in writing
              immediately upon the occurrence of any such unauthorized release
              or other breach of which it is aware.
            </p>
          </li>
          <li>
            <h2>Termination and Survival</h2>
            <p>
              This Agreement shall terminate upon termination of the agreement
              to which this non-disclosure agreement is annexed. Nevertheless,
              the obligations of the Receiving Party with respect to
              Confidential Information received prior to termination, will
              survive for a period of three (3) years following termination or
              expiration of this Agreement.
            </p>
          </li>
          <li>
            <h2>Severability</h2>
            <p>
              If any provision of this Agreement shall be held by a court of
              competent jurisdiction to be illegal, invalid or unenforceable,
              the remaining provisions shall remain in full force and effect.
            </p>
          </li>
          <li>
            <h2>Entire Agreement</h2>
            <p>
              This Agreement constitutes the entire agreement between the
              parties with respect to the subject matter hereof and supersedes
              any prior understanding and agreements between and among them
              respecting the subject matter hereof. This Agreement shall not be
              modified except by a written agreement signed by both parties. No
              delay, failure or waiver of either party’s exercise or partial
              exercise of any right or remedy under this Agreement shall operate
              to limit, impair, preclude, cancel, waive or otherwise affect such
              right or remedy. No waiver of any provision of this Agreement
              shall constitute a waiver of any other provision(s) or of the same
              provision on another occasion.
            </p>
          </li>
          <li>
            <h2>Counterparts</h2>
            <p>
              This Agreement may be executed in counterparts, each of which
              shall be deemed an original but all of which together shall
              constitute one and the same instrument.
            </p>
          </li>
        </ol>
        <div className="flex flex-wrap">
          <div
            className="mt-[20px] mx-auto sm:w-[40%] w-[75%] h-[100px]"
            style={{ borderTop: "1px solid black" }}
          >
            <p className="mt-4">OTMR SURVEY (OPC) PVT LTD</p>
          </div>
          <div
            className="mt-[20px] mx-auto sm:w-[40%] w-[75%] h-[100px]"
            style={{ borderTop: "1px solid black" }}
          >
            <p className="mt-4">
              <span className="COMPANY_OR_WEBSITE"></span>
            </p>
          </div>
          <div
            className="mb-[20px] mx-auto sm:w-[40%] w-[75%] h-[100px]"
            style={{ borderBottom: "1px solid black" }}
          >
            <p>Authorized Representative Signature:</p>
          </div>
          <div
            className="mt-[20px] mx-auto sm:w-[40%] w-[75%] h-[100px]"
            style={{ borderBottom: "1px solid black" }}
          >
            <p>Authorized Representative Signature:</p>
          </div>
        </div>
      </div>
      <NextPreviousBtns generatePDF={generatePDF} />
    </div>
  );
};

export default PublisherAgreement;
