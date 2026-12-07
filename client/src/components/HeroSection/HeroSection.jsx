import './HeroSection.css';

function HeroSection() {
    return (
        <section className="hero-section">

            <div className="hero-content">
                <p className="hero-label">THE EVERYDAY</p>

                <h1 className="hero-title">PRETTY EDIT</h1>

                <p className="hero-description">
                    Pieces that make getting dressed
                    feel a little more you.
                </p>
                <button className="hero-button">Shop Now</button>
            </div>

            <div className="hero-image">
                <img src="/hero-banner.jpg" alt="Latest fashion collection" />

            </div>

        </section>
    );
}

export default HeroSection;


{/* <section className="hero-section">
        //   <div className="hero-section-content">
        //     <h1 className="hero-section-title">THE BLUSH EDIT</h1>
        // </div>  
        // <div className="hero-section-img">
        //     <img src={heroImg} alt="Hero" />
        // </div>
        // </section> */}