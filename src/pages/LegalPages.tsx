export const PrivacyPage = () => (
  <div className="container mx-auto px-4 py-16 max-w-3xl prose prose-slate">
    <h1>Privacy Policy</h1>
    <p>Last updated: {new Date().toLocaleDateString()}</p>
    <p>At TechVault, we take your privacy seriously. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website.</p>
    
    <h2>Information We Collect</h2>
    <p>We may collect information about you in a variety of ways. The information we may collect on the Site includes:</p>
    <ul>
      <li><strong>Personal Data:</strong> Personally identifiable information, such as your name, shipping address, email address, and telephone number, that you voluntarily give to us when you register with the Site or when you choose to participate in various activities related to the Site.</li>
      <li><strong>Derivative Data:</strong> Information our servers automatically collect when you access the Site, such as your IP address, your browser type, your operating system, your access times, and the pages you have viewed directly before and after accessing the Site.</li>
    </ul>

    <h2>Use of Your Information</h2>
    <p>Having accurate information about you permits us to provide you with a smooth, efficient, and customized experience. We may use information collected about you via the Site to:</p>
    <ul>
      <li>Create and manage your account.</li>
      <li>Process your orders and deliver products.</li>
      <li>Send you email newsletters and marketing promotions.</li>
      <li>Respond to customer service requests.</li>
    </ul>

    <h2>Security of Your Information</h2>
    <p>We use administrative, technical, and physical security measures to help protect your personal information. While we have taken reasonable steps to secure the personal information you provide to us, please be aware that despite our efforts, no security measures are perfect or impenetrable, and no method of data transmission can be guaranteed against any interception or other type of misuse.</p>
  </div>
);

export const TermsPage = () => (
  <div className="container mx-auto px-4 py-16 max-w-3xl prose prose-slate">
    <h1>Terms and Conditions</h1>
    <p>Last updated: {new Date().toLocaleDateString()}</p>
    <p>Please read these Terms and Conditions carefully before using the TechVault website.</p>

    <h2>Agreement to Terms</h2>
    <p>By using our Site, you agree to be bound by these Terms and Conditions. If you do not agree to abide by the terms of this Agreement, you are not authorized to use or access the Site.</p>

    <h2>Intellectual Property Rights</h2>
    <p>Unless otherwise indicated, the Site is our proprietary property and all source code, databases, functionality, software, website designs, audio, video, text, photographs, and graphics on the Site (collectively, the "Content") and the trademarks, service marks, and logos contained therein (the "Marks") are owned or controlled by us or licensed to us, and are protected by copyright and trademark laws.</p>

    <h2>User Representations</h2>
    <p>By using the Site, you represent and warrant that:</p>
    <ul>
      <li>All registration information you submit will be true, accurate, current, and complete.</li>
      <li>You will maintain the accuracy of such information and promptly update such registration information as necessary.</li>
      <li>You have the legal capacity and you agree to comply with these Terms and Conditions.</li>
      <li>You are not a minor in the jurisdiction in which you reside.</li>
    </ul>
  </div>
);

export const ShippingPage = () => (
  <div className="container mx-auto px-4 py-16 max-w-3xl prose prose-slate">
    <h1>Shipping Policy</h1>
    <p>TechVault is committed to delivering your order accurately, in good condition, and always on time.</p>

    <h2>Shipping Methods & Delivery Times</h2>
    <ul>
      <li><strong>Standard Shipping (USPS):</strong> 5-7 business days. Free on orders over $500.</li>
      <li><strong>Priority Shipping (UPS):</strong> 3-5 business days. Flat rate of $15.00.</li>
      <li><strong>Express Shipping (FedEx):</strong> 1-2 business days. Flat rate of $25.00.</li>
    </ul>

    <h2>Order Processing</h2>
    <p>Orders are processed within 1-2 business days. Orders placed on weekends or holidays will be processed on the next business day.</p>

    <h2>Tracking Your Order</h2>
    <p>Once your order has been shipped, you will receive an email with your tracking number and a link to track your package.</p>
  </div>
);

export const ReturnsPage = () => (
  <div className="container mx-auto px-4 py-16 max-w-3xl prose prose-slate">
    <h1>Return & Refund Policy</h1>
    <p>We want you to be completely satisfied with your purchase. If you are not satisfied, you may return your item within 30 days of the delivery date.</p>

    <h2>Eligibility for Returns</h2>
    <p>To be eligible for a return, your item must be in the same condition that you received it, unworn or unused, with tags, and in its original packaging. You’ll also need the receipt or proof of purchase.</p>

    <h2>Return Process</h2>
    <ol>
      <li>Contact our support team at support@techvault.com to initiate a return.</li>
      <li>We will provide you with a Return Merchandise Authorization (RMA) number and a prepaid shipping label.</li>
      <li>Pack your item securely and attach the shipping label.</li>
      <li>Drop off the package at the nearest carrier location.</li>
    </ol>

    <h2>Refunds</h2>
    <p>Once we receive your return and inspect it, we will notify you of the approval or rejection of your refund. If approved, your refund will be processed, and a credit will automatically be applied to your original method of payment within 10 business days.</p>
  </div>
);

export const WarrantyPage = () => (
  <div className="container mx-auto px-4 py-16 max-w-3xl prose prose-slate">
    <h1>Warranty Information</h1>
    <p>TechVault stands behind the quality of our products.</p>
    <h2>New Products</h2>
    <p>All new products come with the standard manufacturer's warranty, which typically ranges from 1 to 3 years. Please refer to the specific product documentation for details.</p>
    <h2>Refurbished Products</h2>
    <p>We offer a comprehensive 1-year warranty on all refurbished laptops. This covers hardware defects and malfunctions that occur during normal use.</p>
    <h2>What is Covered?</h2>
    <ul>
      <li>Hard drive failures</li>
      <li>RAM issues</li>
      <li>Screen defects (dead pixels, etc.)</li>
      <li>Motherboard failures</li>
      <li>Power supply issues</li>
    </ul>
    <h2>What is Not Covered?</h2>
    <ul>
      <li>Accidental damage (drops, spills)</li>
      <li>Software issues (viruses, OS corruption)</li>
      <li>Battery life degradation (consumable component)</li>
    </ul>
  </div>
);
