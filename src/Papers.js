import React from 'react';
import CustomNavbar from './CustomNavbar';
import './Papers.css';
import papersData from './papers.json';

function Papers() {
    return (
        <div className="App">
            <CustomNavbar />
            <main className="papers-container">
                {papersData.map((section) => (
                    <section key={section.category} className="papers-section">
                        <h1 style={{textAlign: 'center'}}>{section.category}</h1>
                        <ul className="papers-list">
                            {section.items.map((paper, index) => (
                                <li key={paper.fileName || index} className="paper-item">
                                    <a
                                        href={`/${paper.fileName}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="paper-link"
                                    >
                                        {paper.title}
                                    </a>
                                    <div className="paper-meta">
                                        {paper.authors} ({paper.year}){paper.venue ? `, ${paper.venue}` : ''}
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </section>
                ))}
            </main>
        </div>
    );
}

export default Papers;