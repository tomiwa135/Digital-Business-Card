export default function MainContent() {
    return (
        <>
        <main className="border">
            <img src="src/assets/Profile_Pic1x1.jpg" className="profile-picture" alt="Profile Picture" />
            <div className="section-container">
                <div className="head"><span><h1 className="heading">Tomiwa Akinrotimi</h1>
                <p className="subheading">Frontend Developer</p></span></div>
                
                <a href="https://woodenedgestudios.com" className="mywebsite">Visit my website</a>
                <span className="buttons"><button className="email" href="tomiwa.akinrotimi@gmail.com"> Email</button><button className="contact">LinkedIn</button></span>
                <div className="text-content">
                    <h2>About</h2>
                    <p>I am a frontend developer with a particular interest in building things and automating daily tasks. 
                    I try to keep up with security and best practices, and am always looking for new things to learn.</p>
                    <h2>Interest</h2>
                    <p>Food lover, Woodworking, Music, Entrepreneur, React</p>
                </div>
            </div>
        </main>
        </>
    )
}