import Footer from '@/src/components/Footer';
import Navbar from '@/src/components/Navbar';
import React from 'react';

const CommonLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <div>
            <Navbar></Navbar>
            <main className="min-h-dvh">{
                children
            } </main>
            <Footer></Footer>
        </div>
    );
};

export default CommonLayout;