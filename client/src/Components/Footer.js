import React from 'react';
import '../Styles/Footer.css';


function Footer() {
    return (
        <footer className="footer">
            <div className="footer-content">
                <p>UG & PG Graduate Centre</p>
                <p>HSR, Bengaluru - 560050</p>
                <p>Phone No: 080-0002143 / 080-2552000 | Email: <a href="mailto:courses@gmail.com">courses@gmail.com</a></p>
                <p>
                    <strong>For Admission Enquiries:</strong><br />
                    Ms.  - <a href="tel:+918889682277">88878 82277</a><br />
                    Ms.  - <a href="tel:+918971192474">89711 098474</a><br />
                    Ms.  - <a href="tel:+9198803440642">98812 90642</a><br />
                    Contact: (Timing 10:00 am to 5:00 pm from Monday to Saturday)
                </p>
                <div className="footer-links">
                    <a href="/alumni">Alumni</a> | 
                    <a href="/students">Students</a> | 
                    <a href="/calendar">Calendar</a> | 
                    <a href="/contact">Contact</a> | 
                    <a href="/maps">Maps</a>
                </div>
                <p>&copy; 2023 UG Graduate Centre | All rights reserved </p>
            </div>
        </footer>
    );
}

export default Footer;
