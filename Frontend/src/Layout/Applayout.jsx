import React from 'react';
import LoanApprovalUI from '../Pages/LoanApprovalUI';
import Header from '../Components/Header';
import Footer from '../Components/Footer';

const Applayout = () => {
  return (
    <div>
        <Header/>
     <LoanApprovalUI/>
     <Footer/>
    </div>
  );
}

export default Applayout;
