import React from 'react';

export default function InsightCards() {
  return (
    <div className="grid">
      {/* Featured Left Card */}
      <article className="card featured">
        <div className="card-img-wrapper">
          <img 
            src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1000&q=85" 
            alt="Freelance developer at work" 
          />
        </div>
        <div className="card-body">
          <span className="tag">Freelancing</span>
          <h3>The Ultimate Guide to Freelance Success in IT</h3>
          <p>Learn proven strategies to build a thriving freelance career in the competitive IT industry.</p>
          <span className="read">Learn more →</span>
        </div>
      </article>

      {/* Right side stack of smaller row cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
        
        {/* Row Card 1 */}
        <article className="card row">
          <img 
            src="https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&q=85" 
            alt="Design boards and colour samples" 
          />
          <div className="card-body">
            <span className="tag">Design</span>
            <h3>UI/UX Design Principles That Convert</h3>
            <span className="read">Learn more →</span>
          </div>
        </article>

        {/* Row Card 2 */}
        <article className="card row">
          <img 
            src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&q=85" 
            alt="Mobile apps on phones" 
          />
          <div className="card-body">
            <span className="tag">Mobile Development</span>
            <h3>Building Cross-Platform Apps with React Native</h3>
            <span className="read">Learn more →</span>
          </div>
        </article>

        {/* Row Card 3 */}
        <article className="card row">
          <img 
            src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=85" 
            alt="Business analytics dashboard" 
          />
          <div className="card-body">
            <span className="tag">Data Science</span>
            <h3>Data Analytics for Business Growth</h3>
            <span className="read">Learn more →</span>
          </div>
        </article>

      </div>
    </div>
  );
}
