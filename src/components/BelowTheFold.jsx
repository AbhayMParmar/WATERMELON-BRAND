import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Droplets, Leaf, Zap, Heart, Plus, Minus, Star } from 'lucide-react';

const FadeIn = ({ children, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.8, delay }}
  >
    {children}
  </motion.div>
);

const BelowTheFold = ({ variant }) => {
  return (
    <div style={styles.container}>
      {/* 1. Product / About */}
      <section id="product" className="responsive-section" style={styles.section}>
        <FadeIn>
          <div className="responsive-grid-2" style={styles.twoCol}>
            <div style={styles.textCol}>
              <h2 className="responsive-heading" style={styles.heading}>The Perfect Balance</h2>
              <p style={styles.paragraph}>
                We reimagined soda. Real fruit juice meets crisp carbonation, delivering a satisfying taste without the guilt. 
                Experience the pure essence of watermelon in every sip.
              </p>
            </div>
            <div style={styles.imgCol}>
              <img 
                src="/promotional_image.png" 
                alt="Watermelon Promotion" 
                style={styles.promoImg} 
              />
            </div>
          </div>
        </FadeIn>
      </section>

      {/* 2. Ingredients & Benefits */}
      <section id="ingredients" className="responsive-section" style={{...styles.section, backgroundColor: '#080808'}}>
        <FadeIn>
          <h2 className="responsive-heading" style={{...styles.heading, textAlign: 'center', marginBottom: '60px'}}>Why It's Better</h2>
          <div style={styles.grid3}>
            {[
              { icon: <Leaf size={32} color={variant.color} />, title: 'Natural Flavors', desc: 'Crafted with authentic plant-based ingredients.' },
              { icon: <Heart size={32} color={variant.color} />, title: 'Low Sugar', desc: 'Only 3g of naturally occurring sugars per can.' },
              { icon: <Zap size={32} color={variant.color} />, title: 'Functional', desc: 'Infused with electrolytes for natural hydration.' },
            ].map((item, i) => (
              <motion.div 
                key={i} 
                style={styles.featureCard}
                whileHover={{ y: -10 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div style={styles.iconWrapper}>{item.icon}</div>
                <h3 style={styles.cardTitle}>{item.title}</h3>
                <p style={styles.cardDesc}>{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </FadeIn>
      </section>

      {/* 3. Nutrition Facts */}
      <section id="nutrition" className="responsive-section" style={styles.section}>
        <FadeIn>
          <div style={styles.nutritionContainer}>
            <h2 style={styles.nutritionHeading}>Nutrition Facts</h2>
            <div style={styles.nutritionRow}><span>Calories</span> <span>15</span></div>
            <div style={styles.nutritionRow}><span>Total Fat</span> <span>0g</span></div>
            <div style={styles.nutritionRow}><span>Sodium</span> <span>15mg</span></div>
            <div style={styles.nutritionRow}><span>Total Carbohydrate</span> <span>4g</span></div>
            <div style={styles.nutritionRow}><span>Total Sugars</span> <span>3g</span></div>
            <div style={styles.nutritionRow}><span>Protein</span> <span>0g</span></div>
            <p style={{...styles.cardDesc, marginTop: '20px', fontSize: '0.8rem'}}>
              Not a significant source of saturated fat, trans fat, cholesterol, dietary fiber, vitamin D, calcium, iron, and potassium.
            </p>
          </div>
        </FadeIn>
      </section>

      {/* 4. Reviews */}
      <section id="reviews" className="responsive-section" style={{...styles.section, backgroundColor: '#080808'}}>
        <FadeIn>
          <h2 className="responsive-heading" style={{...styles.heading, textAlign: 'center', marginBottom: '60px'}}>What People Say</h2>
          <div className="responsive-grid-2" style={styles.grid2}>
            {[
              { text: "Hands down the best sparkling water I've ever had. The watermelon flavor is incredibly authentic.", author: "Sarah M." },
              { text: "Finally, a soda substitute that actually tastes premium. The mint variant is my daily go-to now.", author: "James T." },
            ].map((review, i) => (
              <div key={i} style={styles.reviewCard}>
                <div style={{display: 'flex', gap: '4px', marginBottom: '16px'}}>
                  {[1,2,3,4,5].map(s => <Star key={s} size={16} color={variant.color} fill={variant.color} />)}
                </div>
                <p style={styles.reviewText}>"{review.text}"</p>
                <p style={styles.reviewAuthor}>— {review.author}</p>
              </div>
            ))}
          </div>
        </FadeIn>
      </section>

      {/* 5. FAQ */}
      <section id="faq" className="responsive-section" style={styles.section}>
        <FadeIn>
          <h2 className="responsive-heading" style={{...styles.heading, textAlign: 'center', marginBottom: '60px'}}>Common Questions</h2>
          <div style={styles.faqContainer}>
            <FaqItem question="Is it caffeinated?" answer="Our core line is completely caffeine-free, relying on natural B-vitamins for a subtle energy lift." />
            <FaqItem question="Are there artificial sweeteners?" answer="Never. We use a proprietary blend of stevia leaf extract and a touch of organic cane sugar." />
            <FaqItem question="Where do you source your watermelon?" answer="We partner with sustainable farms in California to source the highest quality organic watermelons." />
          </div>
        </FadeIn>
      </section>

      {/* Final CTA */}
      <section className="responsive-section" style={styles.finalCta}>
        <FadeIn>
          <h1 className="responsive-heading" style={{...styles.heading, fontSize: '4rem', marginBottom: '30px', textAlign: 'center'}}>
            Taste the Summer
          </h1>
          <div style={{display: 'flex', justifyContent: 'center'}}>
            <button 
              style={{
                padding: '20px 48px', 
                backgroundColor: variant.color, 
                color: '#000', 
                borderRadius: '100px',
                border: 'none',
                fontWeight: 'bold',
                fontSize: '1.2rem',
                cursor: 'pointer'
              }}
            >
              Order Now
            </button>
          </div>
        </FadeIn>
      </section>
    </div>
  );
};

const FaqItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div style={styles.faqItem} onClick={() => setIsOpen(!isOpen)}>
      <div style={styles.faqHeader}>
        <h3 style={styles.faqQuestion}>{question}</h3>
        {isOpen ? <Minus size={20} /> : <Plus size={20} />}
      </div>
      <motion.div 
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
        style={{ overflow: 'hidden' }}
      >
        <p style={styles.faqAnswer}>{answer}</p>
      </motion.div>
    </div>
  );
};

const styles = {
  container: {
    padding: '0',
  },
  section: {
    padding: '120px 5vw',
  },
  twoCol: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '60px',
    alignItems: 'center',
  },
  textCol: {
    maxWidth: '500px',
  },
  heading: {
    fontSize: '3rem',
    fontWeight: 700,
    marginBottom: '24px',
    color: '#fff',
  },
  paragraph: {
    fontSize: '1.2rem',
    lineHeight: 1.6,
    color: 'var(--text-muted)',
  },
  imgCol: {
    display: 'flex',
    justifyContent: 'center',
  },
  promoImg: {
    width: '100%',
    maxWidth: '500px',
    borderRadius: '24px',
    objectFit: 'cover',
  },
  grid3: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '30px',
  },
  grid2: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '30px',
  },
  featureCard: {
    background: 'rgba(255, 255, 255, 0.03)',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    padding: '40px',
    borderRadius: '24px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  iconWrapper: {
    marginBottom: '24px',
    padding: '16px',
    background: 'rgba(255, 255, 255, 0.05)',
    borderRadius: '16px',
  },
  cardTitle: {
    fontSize: '1.5rem',
    marginBottom: '12px',
    color: '#fff',
  },
  cardDesc: {
    color: 'var(--text-muted)',
    lineHeight: 1.6,
  },
  nutritionContainer: {
    maxWidth: '500px',
    margin: '0 auto',
    background: '#fff',
    color: '#000',
    padding: '40px',
    borderRadius: '12px',
  },
  nutritionHeading: {
    fontSize: '2.5rem',
    borderBottom: '10px solid #000',
    paddingBottom: '10px',
    marginBottom: '20px',
  },
  nutritionRow: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '12px 0',
    borderBottom: '1px solid #ccc',
    fontWeight: 600,
    fontSize: '1.1rem',
  },
  reviewCard: {
    background: 'rgba(255, 255, 255, 0.03)',
    padding: '40px',
    borderRadius: '24px',
  },
  reviewText: {
    fontSize: '1.2rem',
    lineHeight: 1.6,
    color: '#fff',
    fontStyle: 'italic',
    marginBottom: '24px',
  },
  reviewAuthor: {
    color: 'var(--text-muted)',
    fontWeight: 600,
  },
  faqContainer: {
    maxWidth: '800px',
    margin: '0 auto',
  },
  faqItem: {
    borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
    padding: '30px 0',
    cursor: 'pointer',
  },
  faqHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  faqQuestion: {
    fontSize: '1.2rem',
    fontWeight: 500,
    color: '#fff',
  },
  faqAnswer: {
    paddingTop: '20px',
    color: 'var(--text-muted)',
    lineHeight: 1.6,
  },
  finalCta: {
    padding: '150px 5vw',
    backgroundColor: '#050505',
    background: 'radial-gradient(circle at center, rgba(255,255,255,0.05) 0%, transparent 70%)',
  }
};

export default BelowTheFold;
