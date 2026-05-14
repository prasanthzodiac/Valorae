import Navbar from '../components/valorae/Navbar';
import HeroSection from '../components/valorae/HeroSection';
import CollectiblesGallery from '../components/valorae/CollectiblesGallery';
import DropsSection from '../components/valorae/DropsSection';
import HowItWorks from '../components/valorae/HowItWorks';
import AuthSection from '../components/valorae/AuthSection';
import CategoriesSection from '../components/valorae/CategoriesSection';
import VaultSection from '../components/valorae/VaultSection';
import GenesisSection from '../components/valorae/GenesisSection';
import CreatorSection from '../components/valorae/CreatorSection';
import PackagingSection from '../components/valorae/PackagingSection';
import VisionSection from '../components/valorae/VisionSection';
import Footer from '../components/valorae/Footer';

export default function Home() {
    return (
        <div className="min-h-screen" style={{ background: '#050505', color: '#F2F2F2' }}>
            <Navbar />
            <main>
                <HeroSection />
                <CollectiblesGallery />
                <DropsSection />
                <HowItWorks />
                <AuthSection />
                <CategoriesSection />
                <VaultSection />
                <GenesisSection />
                <CreatorSection />
                <PackagingSection />
                <VisionSection />
            </main>
            <Footer />
        </div>
    );
}