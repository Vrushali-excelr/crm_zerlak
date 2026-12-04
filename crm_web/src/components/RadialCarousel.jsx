'use client';

import React, { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'motion/react';
import { X } from 'lucide-react';

const containerStyle = {
  position: 'relative',
  display: 'flex',
  width: '100%',
  height: 'auto',
  minHeight: '500px',
  alignItems: 'center',
  justifyContent: 'center',
  overflow: 'visible',
  userSelect: 'none',
  touchAction: 'pan-y',
  zIndex: 1,
};

const cardStyle = (size) => ({
  position: 'relative',
  width: `${size}px`,
  height: 'auto',
  maxWidth: '100%',
  borderRadius: '24px', // Slightly smaller radius for mobile
  border: '1px solid #E2E8F0',
  backgroundColor: '#FFFFFF',
  padding: '10px',
  boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
  overflow: 'hidden',
  cursor: 'pointer',
});

const imageStyle = (size) => ({
  width: '100%',
  height: `${size}px`,
  borderRadius: '16px',
  objectFit: 'cover',
});

const closeButtonStyle = {
  position: 'absolute',
  top: '16px',
  right: '16px',
  width: '32px',
  height: '32px',
  borderRadius: '50%',
  backgroundColor: 'rgba(255, 255, 255, 0.9)',
  border: 'none',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
  backdropFilter: 'blur(10px)',
  transition: 'all 0.2s ease',
  zIndex: 10,
};

const radialWrapperStyle = (isPanning) => ({
  position: 'relative',
  display: 'flex',
  width: '100%',
  height: '100%',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: isPanning ? 'grabbing' : 'grab',
  touchAction: isPanning ? 'none' : 'pan-y',
});

const itemWrapperStyle = {
  position: 'absolute',
  cursor: 'pointer',
};

const itemCardStyle = (size) => ({
  width: `${size}px`,
  height: `${size}px`,
  borderRadius: '16px',
  border: '1px solid #E2E8F0',
  backgroundColor: '#FFFFFF',
  padding: '4px',
  boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
  overflow: 'hidden',
});

const itemImageStyle = {
  width: '100%',
  height: '100%',
  borderRadius: '12px',
  objectFit: 'cover',
};

export const RadialCarousel = ({
  items,
  radius = 260,
  thumbnailSize = 110,
  centerSize = 400,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPanning, setIsPanning] = useState(false);
  const [responsiveSizes, setResponsiveSizes] = useState({ radius, thumbnailSize, centerSize });
  
  // New states for hover info
  const [hoveredItem, setHoveredItem] = useState(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isMobileDevice, setIsMobileDevice] = useState(false);

  useEffect(() => {
    const updateSizes = () => {
      const width = window.innerWidth;
      setIsMobileDevice(width <= 768);

      if (width < 400) {
        setResponsiveSizes({ radius: Math.min(radius, 110), thumbnailSize: Math.min(thumbnailSize, 70), centerSize: Math.min(centerSize, 260) });
      } else if (width < 640) {
        setResponsiveSizes({ radius: Math.min(radius, 140), thumbnailSize: Math.min(thumbnailSize, 80), centerSize: Math.min(centerSize, 300) });
      } else if (width < 1024) {
        setResponsiveSizes({ radius: Math.min(radius, 200), thumbnailSize: Math.min(thumbnailSize, 90), centerSize: Math.min(centerSize, 340) });
      } else {
        setResponsiveSizes({ radius, thumbnailSize, centerSize });
      }
    };
    updateSizes();
    window.addEventListener('resize', updateSizes);
    return () => window.removeEventListener('resize', updateSizes);
  }, [radius, thumbnailSize, centerSize]);

  const rotation = useMotionValue(0);
  const smoothRotation = useSpring(rotation, { bounce: 0.15, duration: 0.1 });

  const toggleExpand = useCallback(() => setIsExpanded((prev) => !prev), []);
  
  const handleItemClick = (index) => {
    setActiveIndex(index);
    setIsExpanded(true);
  };

  // Mouse tracking for the hover box
  const handleMouseMove = (e) => {
    if (!isMobileDevice) {
      setMousePos({ x: e.clientX, y: e.clientY });
    }
  };

  const containerVariants = {
    collapsed: { transition: { staggerChildren: 0.01, staggerDirection: -1 } },
    expanded: { transition: { staggerChildren: 0.03, delayChildren: 0.1 } },
  };

  const currentItem = items[activeIndex];

  return (
    <div style={containerStyle} onMouseMove={handleMouseMove}>
      <AnimatePresence mode="popLayout">
        {!isExpanded ? (
          <motion.div
            key="radial-view"
            variants={containerVariants}
            initial="collapsed"
            animate="expanded"
            exit="collapsed"
            style={radialWrapperStyle(isPanning)}
            onPanStart={() => setIsPanning(true)}
            onPanEnd={() => setIsPanning(false)}
            onPan={(_, info) => {
              rotation.set(rotation.get() + info.delta.x * 0.5);
            }}
          >
            {/* CENTER TITLE/DESCRIPTION */}
            {!hoveredItem && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                style={{
                  position: 'absolute',
                  width: responsiveSizes.centerSize * 0.8,
                  textAlign: 'center',
                  zIndex: 2,
                  pointerEvents: 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px'
                }}
              >
                <div style={{ 
                  width: isMobileDevice ? '40px' : '60px', 
                  height: isMobileDevice ? '40px' : '60px', 
                  borderRadius: '50%', 
                  background: 'linear-gradient(135deg, #7C3AED, #3B82F6)', 
                  color: 'white', 
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: isMobileDevice ? '1.2rem' : '1.5rem', 
                  fontWeight: 800, 
                  marginBottom: isMobileDevice ? '4px' : '8px',
                  boxShadow: '0 10px 25px rgba(124, 58, 237, 0.4)'
                }}>
                  {currentItem.title.charAt(0)}
                </div>
                <h3 style={{ 
                  margin: 0, 
                  fontSize: isMobileDevice ? '1.1rem' : '1.4rem', 
                  fontWeight: 800, 
                  color: '#1E293B', 
                  lineHeight: 1.2 
                }}>
                  {currentItem.title}
                </h3>
                <p style={{ 
                  margin: 0, 
                  fontSize: isMobileDevice ? '0.75rem' : '0.9rem', 
                  color: '#64748B', 
                  lineHeight: 1.4, 
                  maxWidth: '90%' 
                }}>
                  {currentItem.description}
                </p>
              </motion.div>
            )}

            {items.map((item, index) => {
              const baseAngle = (index / items.length) * (2 * Math.PI) - Math.PI / 2;
              return (
                <Item
                  key={item.id}
                  item={item}
                  baseAngle={baseAngle}
                  radius={responsiveSizes.radius}
                  thumbnailSize={responsiveSizes.thumbnailSize}
                  rotation={smoothRotation}
                  onClick={() => handleItemClick(index)}
                  onMouseEnter={() => !isMobileDevice && setHoveredItem(item)}
                  onMouseLeave={() => !isMobileDevice && setHoveredItem(null)}
                />
              );
            })}
          </motion.div>
        ) : (
          <motion.div
            key="center-view"
            layout
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ type: 'spring', bounce: 0.15, duration: 0.5 }}
            style={{ 
              position: 'relative', 
              zIndex: 20, 
              width: '100%', 
              maxWidth: `${responsiveSizes.centerSize}px`,
              padding: isMobileDevice ? '0 16px' : '0'
            }}
          >
            <motion.div
              layoutId={`card-${currentItem.id}`}
              style={cardStyle(responsiveSizes.centerSize)}
            >
              <motion.img
                layoutId={`img-${currentItem.id}`}
                src={currentItem.url}
                alt={currentItem.title}
                style={imageStyle(responsiveSizes.centerSize * (isMobileDevice ? 0.6 : 0.7))}
                draggable={false}
              />
              
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                style={{ padding: isMobileDevice ? '12px 4px 4px 4px' : '16px 8px 8px 8px', textAlign: 'center' }}
              >
                <h3 style={{ margin: 0, fontSize: isMobileDevice ? '1rem' : '1.2rem', color: '#1E293B', fontWeight: 700 }}>
                  {currentItem.title}
                </h3>
                <p style={{ margin: '6px 0 0 0', fontSize: isMobileDevice ? '0.8rem' : '0.9rem', color: '#64748B', lineHeight: 1.5 }}>
                  {currentItem.description}
                </p>
              </motion.div>

              <button
                onClick={(e) => { e.stopPropagation(); toggleExpand(); }}
                style={closeButtonStyle}
                onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.05)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
              >
                <X size={isMobileDevice ? 18 : 24} color="#64748B" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CURSOR REVEAL BOX (Desktop Only) */}
      {!isMobileDevice && hoveredItem && !isExpanded && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9 }}
          style={{
            position: 'fixed',
            left: mousePos.x + 20,
            top: mousePos.y + 20,
            zIndex: 9999,
            backgroundColor: 'white',
            borderRadius: '16px',
            padding: '16px 20px',
            boxShadow: '0 20px 40px -10px rgba(15, 23, 42, 0.25)',
            border: '1px solid #E2E8F0',
            pointerEvents: 'none',
            maxWidth: '280px',
          }}
        >
          <h4 style={{ margin: 0, fontSize: '0.95rem', fontWeight: 700, color: '#1E293B', marginBottom: '4px' }}>
            {hoveredItem.title}
          </h4>
          <p style={{ margin: 0, fontSize: '0.8rem', color: '#64748B', lineHeight: 1.4 }}>
            {hoveredItem.description}
          </p>
        </motion.div>
      )}
    </div>
  );
};

const Item = ({ item, baseAngle, radius, thumbnailSize, rotation, onClick, onMouseEnter, onMouseLeave }) => {
  const x = useTransform(rotation, (r) => {
    const currentAngle = baseAngle + (r * Math.PI) / 180;
    return Math.cos(currentAngle) * radius;
  });

  const y = useTransform(rotation, (r) => {
    const currentAngle = baseAngle + (r * Math.PI) / 180;
    return Math.sin(currentAngle) * radius;
  });

  const rotate = useTransform(rotation, (r) => {
    const currentAngle = baseAngle + (r * Math.PI) / 180;
    return (currentAngle * 180) / Math.PI + 90;
  });

  const itemVariants = {
    collapsed: { opacity: 0, scale: 0.8, transition: { type: 'spring', bounce: 0.4, duration: 0.5 } },
    expanded: { scale: 1, opacity: 1, transition: { type: 'spring', bounce: 0.4, duration: 0.5 } },
  };

  return (
    <motion.div
      variants={itemVariants}
      style={{ ...itemWrapperStyle, x, y, rotate }}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <motion.div
        layoutId={`card-${item.id}`}
        style={itemCardStyle(thumbnailSize)}
      >
        <motion.img
          layoutId={`img-${item.id}`}
          src={item.url}
          alt={item.title}
          style={itemImageStyle}
          draggable={false}
        />
      </motion.div>
    </motion.div>
  );
};