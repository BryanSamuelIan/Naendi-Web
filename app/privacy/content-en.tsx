export default function PrivacyEn() {
  return (
    <>
      <div className="last-updated">
        🕒 <strong>Last Updated:</strong> August 7, 2026
      </div>

      <p className="privacy-intro">
        This Privacy Policy explains how the developers of <strong>Naendi</strong>{" "}
        (&quot;Naendi,&quot; &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) collect,
        use, store, and protect information when you use the Naendi application
        (&quot;the App&quot;).
      </p>
      <p className="privacy-consent">
        By using Naendi, you agree to the practices described in this Privacy Policy.
      </p>

      <div className="privacy-block animate-on-scroll" id="section-1">
        <h2>
          <span className="sec-num" aria-hidden="true">
            1
          </span>{" "}
          Information We Collect
        </h2>
        <p>
          Naendi is designed to operate without requiring users to create an account or
          provide personal information.
        </p>

        <h3>1.1 Location Information</h3>
        <p>
          Naendi may request access to your device&apos;s location (GPS) to provide
          location-based features.
        </p>
        <p>Your location is used primarily to:</p>
        <ul>
          <li>Show places that are nearby.</li>
          <li>Determine your distance from a place.</li>
          <li>
            Verify that you are within approximately <strong>250 meters</strong> of a place
            before allowing you to submit a report for that place.
          </li>
        </ul>
        <p>
          Naendi does <strong>not</strong> require your location to create an account or
          identify you personally.
        </p>
        <p>
          When you use the navigation feature, Naendi opens the navigation functionality
          through <strong>Apple Maps</strong>. Naendi does not provide or operate the
          navigation service itself.
        </p>
        <p>Naendi does not intentionally store your continuous GPS location history.</p>

        <h3>1.2 Device Identifier</h3>
        <p>
          When you submit a report for a place, Naendi uses a device identifier to
          determine whether that device has previously reported the same place.
        </p>
        <p>The device identifier is:</p>
        <ul>
          <li>
            Stored in <strong>iCloud</strong> together with the relevant reported place.
          </li>
          <li>Used to help prevent duplicate reports from the same device.</li>
          <li>Not used to create a user account.</li>
          <li>Not used by Naendi to identify you personally.</li>
          <li>
            Retained indefinitely unless the underlying data is removed or the
            service&apos;s data practices change.
          </li>
        </ul>
        <p>
          Naendi does not intentionally collect your name, email address, phone number,
          home address, or other personal information through the App.
        </p>
      </div>

      <div className="privacy-block animate-on-scroll" id="section-2">
        <h2>
          <span className="sec-num" aria-hidden="true">
            2
          </span>{" "}
          How We Use Information
        </h2>
        <p>
          Information collected or processed by Naendi is used only to provide and maintain
          the App&apos;s functionality.
        </p>
        <p>Specifically, information may be used to:</p>
        <ul>
          <li>Provide nearby-place recommendations and discovery.</li>
          <li>Calculate your distance from places.</li>
          <li>Verify eligibility for location reports.</li>
          <li>Prevent duplicate reports.</li>
          <li>Maintain reported-place counts.</li>
          <li>Synchronize reported-place information between devices through iCloud.</li>
          <li>Diagnose and communicate errors when an operation cannot be completed.</li>
        </ul>
        <div className="policy-note">
          <p>
            Naendi does not sell your information or use it for targeted advertising.
          </p>
        </div>
      </div>

      <div className="privacy-block animate-on-scroll" id="section-3">
        <h2>
          <span className="sec-num" aria-hidden="true">
            3
          </span>{" "}
          Location Reporting
        </h2>
        <p>Naendi allows users to report information about places.</p>
        <p>
          Before a report can be submitted, Naendi checks whether the user&apos;s device is
          within approximately <strong>250 meters</strong> of the relevant place.
        </p>
        <p>
          If the user is within the required distance, Naendi checks whether that device
          has already reported the place.
        </p>
        <p>
          If the device has not previously reported the place, Naendi submits the report
          and increments the relevant report count through iCloud.
        </p>
        <p>
          If the operation fails—for example, because of a network, iCloud, or other
          technical error—Naendi displays an alert explaining that the report could not be
          completed.
        </p>
        <p>
          The device identifier associated with a report is stored with the reported place
          to help prevent repeated reports from the same device.
        </p>
      </div>

      <div className="privacy-block animate-on-scroll" id="section-4">
        <h2>
          <span className="sec-num" aria-hidden="true">
            4
          </span>{" "}
          iCloud and Local Data Storage
        </h2>
        <p>
          Naendi uses <strong>Apple iCloud</strong> to store and synchronize certain
          application data, including information associated with place reports.
        </p>
        <p>
          Relevant data may subsequently be downloaded to the user&apos;s device and stored
          locally using Apple&apos;s <strong>SwiftData</strong> framework.
        </p>
        <p>
          Local storage is used to allow Naendi to access and work with the necessary
          application data on the device.
        </p>
        <p>
          Naendi does not use SwiftData as a separate service for collecting personal
          information. It is a local data-storage technology used by the App.
        </p>
        <p>
          For information about Apple&apos;s handling of data through iCloud and related
          services, users should refer to Apple&apos;s applicable privacy documentation.
        </p>
      </div>

      <div className="privacy-block animate-on-scroll" id="section-5">
        <h2>
          <span className="sec-num" aria-hidden="true">
            5
          </span>{" "}
          Apple Maps
        </h2>
        <p>
          When you choose to navigate to a place, Naendi may open{" "}
          <strong>Apple Maps</strong> to provide directions.
        </p>
        <p>Naendi does not operate the mapping or navigation service.</p>
        <p>
          Once navigation is handed off to Apple Maps, the use of location information and
          navigation services is subject to Apple&apos;s applicable terms and privacy
          practices.
        </p>
      </div>

      <div className="privacy-block animate-on-scroll" id="section-6">
        <h2>
          <span className="sec-num" aria-hidden="true">
            6
          </span>{" "}
          Information We Do Not Collect
        </h2>
        <p>
          Naendi does not require users to create an account and does not intentionally
          collect personal information such as:
        </p>
        <ul>
          <li>Name</li>
          <li>Email address</li>
          <li>Phone number</li>
          <li>Password</li>
          <li>Home address</li>
          <li>Date of birth</li>
          <li>Profile information</li>
          <li>Payment information</li>
        </ul>
        <p>
          The App may process technical information, such as a device identifier, for
          functionality such as preventing duplicate reports.
        </p>
      </div>

      <div className="privacy-block animate-on-scroll" id="section-7">
        <h2>
          <span className="sec-num" aria-hidden="true">
            7
          </span>{" "}
          Data Sharing
        </h2>
        <p>Naendi does not sell, rent, or trade user information.</p>
        <p>
          Naendi may rely on Apple&apos;s iCloud and Apple Maps services to provide certain
          App functionality. Information handled by those services may be subject to
          Apple&apos;s own privacy policies and terms.
        </p>
        <p>
          Naendi does not intentionally share the device identifier associated with reports
          with advertisers or data brokers.
        </p>
      </div>

      <div className="privacy-block animate-on-scroll" id="section-8">
        <h2>
          <span className="sec-num" aria-hidden="true">
            8
          </span>{" "}
          Data Security
        </h2>
        <p>
          We take reasonable measures to protect information used by Naendi and to limit
          its use to the purposes described in this Privacy Policy.
        </p>
        <p>
          However, no method of electronic storage or transmission can be guaranteed to be
          completely secure.
        </p>
        <p>
          Because Naendi uses Apple&apos;s iCloud infrastructure for certain data, the
          security of data transmitted to or stored through iCloud is also subject to
          Apple&apos;s security measures and policies.
        </p>
      </div>

      <div className="privacy-block animate-on-scroll" id="section-9">
        <h2>
          <span className="sec-num" aria-hidden="true">
            9
          </span>{" "}
          Data Retention
        </h2>
        <p>
          Reported-place information and the device identifier associated with a report may
          be retained indefinitely for the purpose of maintaining report integrity and
          preventing duplicate reports.
        </p>
        <p>
          Location information used by Naendi for nearby-place functionality and distance
          verification is not intentionally retained as a continuous location history.
        </p>
        <p>
          Local application data may remain on your device until it is removed by the App,
          overwritten, or you delete the App or its associated data.
        </p>
      </div>

      <div className="privacy-block animate-on-scroll" id="section-10">
        <h2>
          <span className="sec-num" aria-hidden="true">
            10
          </span>{" "}
          Children&apos;s Privacy
        </h2>
        <p>
          Naendi is intended for users aged <strong>10 and above</strong>.
        </p>
        <p>Naendi does not knowingly require or collect personal information from children.</p>
        <p>
          The App may display information about various types of establishments, including
          restaurants, cafés, bars, and other venues. Displaying information about a venue
          does not mean that the venue&apos;s products or services are available to users
          of every age. Users are responsible for complying with applicable age
          restrictions and local laws.
        </p>
        <p>
          If you believe that a child has provided personal information to Naendi, please
          contact us using the contact information below.
        </p>
      </div>

      <div className="privacy-block animate-on-scroll" id="section-11">
        <h2>
          <span className="sec-num" aria-hidden="true">
            11
          </span>{" "}
          Your Privacy Choices
        </h2>
        <p>
          You may choose not to grant Naendi access to your device&apos;s location.
          However, certain features that depend on location—including nearby-place
          functionality and location-based reporting—may not work correctly without
          location access.
        </p>
        <p>You may also stop using Naendi or remove the App from your device at any time.</p>
        <p>
          If you have questions about information associated with your device or a report,
          you may contact us using the email address below.
        </p>
      </div>

      <div className="privacy-block animate-on-scroll" id="section-12">
        <h2>
          <span className="sec-num" aria-hidden="true">
            12
          </span>{" "}
          Changes to This Privacy Policy
        </h2>
        <p>
          We may update this Privacy Policy from time to time to reflect changes to Naendi,
          its features, or applicable requirements.
        </p>
        <p>
          When we make changes, we will update the{" "}
          <strong>&quot;Last Updated&quot;</strong> date at the top of this Privacy Policy.
        </p>
        <p>
          We encourage users to periodically review this Privacy Policy to remain informed
          about how Naendi handles information.
        </p>
      </div>

      <div className="privacy-block animate-on-scroll" id="section-13">
        <h2>
          <span className="sec-num" aria-hidden="true">
            13
          </span>{" "}
          Contact Us
        </h2>
        <p>
          If you have questions, concerns, or requests regarding this Privacy Policy or
          Naendi&apos;s privacy practices, please contact the developers of Naendi at:
        </p>

        <div className="contact-card">
          <h3>Naendi Developers</h3>
          <p>
            Email:<a href="mailto:satriyahandha1577@gmail.com">satriyahandha1577@gmail.com</a>
          </p>
          <p>We aim to respond to all inquiries as promptly as possible.</p>
        </div>
      </div>

      <div className="closing-statement">
        <strong>
          By using Naendi, you acknowledge that you have read and understood this Privacy
          Policy.
        </strong>
      </div>
    </>
  );
}
