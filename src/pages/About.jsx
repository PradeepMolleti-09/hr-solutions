import { useEffect } from 'react';
import Hero from '../components/Hero';

const About = () => {
    useEffect(() => {
        document.title = "About Us | HR Talent Solutions";
    }, []);
    const snapshot = [
        { label: "Branches", val: "3" },
        { label: "Operating Locations", val: "110+" },
        { label: "Direct Employees", val: "70+" },
        { label: "Associates", val: "4,500+" },
        { label: "Placements", val: "50,000+" }
    ];

    const management = [
        { name: "Narendra Kotti", role: "CEO", img: "https://i.pravatar.cc/150?u=nk" },
        { name: "Dr SSN Srinivas", role: "Advisor", img: "https://i.pravatar.cc/150?u=dsn" },
        { name: "KVS Rajani Kant", role: "AVP HR Operations", img: "https://i.pravatar.cc/150?u=kvs" }
    ];

    const revenue = [
        { year: "20", val: 41 },
        { year: "21", val: 64 },
        { year: "22", val: 85 },
        { year: "23", val: 115 },
        { year: "24", val: 125 }
    ];

    return (
        <main>
            <Hero
                title="About HR Talent Solutions Pvt Ltd"
                subtitle="Established June 9, 2008 - A Legacy of Excellence in Workforce Management"
                bgImage="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80"
            />

            <section className="section" data-reveal>
                <div className="container">
                    <div className="text-center">
                        <h2 className="section-title">Company Snapshot</h2>
                    </div>
                    <div className="stats-grid" style={{ marginTop: '30px' }}>
                        {snapshot.map((s, i) => (
                            <div key={i} className="stat-item">
                                <h2>{s.val}</h2>
                                <p>{s.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section" style={{ backgroundColor: 'var(--dark-blue)', color: 'var(--white)' }} data-reveal>
                <div className="container">
                    <div className="text-center">
                        <h2 className="section-title" style={{ color: 'var(--white)' }}>Our Management</h2>
                    </div>
                    <div className="services-grid">
                        {management.map((m, i) => (
                            <div key={i} className="service-card" style={{ backgroundColor: 'rgba(255,255,255,0.05)', border: 'none' }}>
                                <img
                                    src={m.img} alt={m.name}
                                    style={{ width: '100px', height: '100px', borderRadius: '50%', margin: '0 auto 20px', border: '3px solid var(--orange)' }}
                                />
                                <h3 style={{ color: 'var(--white)' }}>{m.name}</h3>
                                <p style={{ color: 'var(--orange)' }}>{m.role}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section bg-light" data-reveal>
                <div className="container">
                    <div className="text-center">
                        <h2 className="section-title">Revenue Growth (in Cr)</h2>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', height: '300px', padding: '20px', borderBottom: '2px solid var(--dark-blue)' }}>
                        {revenue.map((r, i) => (
                            <div key={i} style={{ textAlign: 'center', width: '15%' }}>
                                <div
                                    className="revenue-bar"
                                    style={{
                                        backgroundColor: 'var(--orange)',
                                        '--bar-height': `${r.val * 2}px`,
                                        width: '100%',
                                        borderRadius: '4px 4px 0 0',
                                        display: 'flex',
                                        alignItems: 'flex-end',
                                        justifyContent: 'center',
                                        color: 'white',
                                        paddingBottom: '5px',
                                        fontWeight: 'bold'
                                    }}
                                >
                                    {r.val}
                                </div>
                                <p style={{ marginTop: '10px', fontWeight: 'bold' }}>FY {r.year}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section" style={{ backgroundColor: 'var(--dark-blue)', color: 'var(--white)' }} data-reveal>
                <div className="container text-center">
                    <h2 className="section-title" style={{ color: 'var(--white)' }}>Vision & Values</h2>
                    <div className="industries-grid" style={{ marginTop: '30px' }}>
                        {["Integrity", "Compliance", "Reliability", "Scalability", "Technology-Driven"].map((v, i) => (
                            <div key={i} className="industry-item value-card" style={{ backgroundColor: 'rgba(236, 123, 36, 0.2)' }}>
                                <h3>{v}</h3>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
};

export default About;
