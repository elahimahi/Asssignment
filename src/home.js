import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import styled, { keyframes } from 'styled-components';

// Dummy data for the author:
const authors = {
  'john-doe': {
    id: 'john-doe',
    name: 'Mu Fazle Elahi Mahi',
    image: 'https://randomuser.me/api/portraits/men/1.jpg',
    bio: 'Technology enthusiast and writer with over 10 years of experience in web development and design.',
    articles: 42,
    followers: 1280,
    following: 56,
    social: {
      twitter: 'johndoe',
      github: 'johndev',
      linkedin: 'in/johndoe'
    }
  },
  'jane-smith': {
    id: 'jane-smith',
    name: 'Jane Smith',
    image: 'https://randomuser.me/api/portraits/women/2.jpg',
    bio: 'Travel blogger and photographer capturing moments around the world. Passionate about sustainable tourism and cultural preservation.',
    articles: 28,
    followers: 3560,
    following: 112,
    social: {
      instagram: 'janesmithtravels',
      twitter: 'travelingjane',
      website: 'janesmithtravels.com'
    }
  },
};

// Generate more realistic dummy articles
function generateDummyArticles(authorId) {
  const titles = [
    "The Future of Web Development",
    "Sustainable Travel Tips",
    "React Hooks Explained",
    "Photography Composition Techniques",
    "Building Scalable APIs",
    "Hidden Gems in Southeast Asia",
    "CSS Grid vs Flexbox",
    "Digital Nomad Lifestyle",
    "State Management in 2023",
    "Minimalist Packing Guide"
  ];
  
  const excerpts = [
    "In this article, we explore the latest trends and what they mean for developers.",
    "Learn how to travel while minimizing your environmental impact.",
    "A comprehensive guide to understanding and using React Hooks effectively.",
    "Professional techniques to elevate your photography skills.",
    "Best practices for building APIs that can handle millions of requests.",
    "Discover these lesser-known but amazing destinations.",
    "When to use each layout system for optimal results.",
    "How to work remotely while traveling the world.",
    "Comparing different state management solutions for modern apps.",
    "How to pack everything you need in just a carry-on."
  ];
  
  return Array.from({ length: 15 }, function(_, i) {
    return {
      id: i + 1,
      title: titles[i % titles.length],
      excerpt: excerpts[i % excerpts.length],
      date: new Date(Date.now() - i * 86400000).toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      }),
      likes: Math.floor(Math.random() * 100),
      comments: Math.floor(Math.random() * 50),
      views: Math.floor(Math.random() * 500),
      readTime: Math.floor(Math.random() * 10) + 3 + " min read",
      category: ['Technology', 'Travel', 'Photography', 'Lifestyle'][i % 4]
    };
  });
}

// Styled components
const AuthorPageContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
`;

const AuthorHeader = styled(motion.div)`
  display: flex;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  border-radius: 20px;
  padding: 40px;
  margin-bottom: 40px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: -50%;
    right: -50%;
    width: 100%;
    height: 200%;
    background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0) 70%);
    transform: rotate(30deg);
  }
`;

const AuthorImage = styled(motion.img)`
  width: 180px;
  height: 180px;
  border-radius: 50%;
  object-fit: cover;
  border: 5px solid white;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  align-self: center;
`;

const AuthorInfo = styled.div`
  flex: 1;
  padding-left: 40px;
  position: relative;
  z-index: 2;
`;

const AuthorName = styled.h1`
  margin: 0;
  font-size: 2.5rem;
  color: #2c3e50;
  font-weight: 700;
  background: linear-gradient(to right, #2c3e50, #4ca1af);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
`;

const AuthorBio = styled.p`
  color: #7f8c8d;
  margin: 15px 0;
  font-size: 1.1rem;
  line-height: 1.6;
`;

const AuthorStats = styled.div`
  display: flex;
  gap: 30px;
  margin: 20px 0;
`;

const StatItem = styled.div`
  text-align: center;
`;

const StatNumber = styled.div`
  font-size: 1.5rem;
  font-weight: 700;
  color: #2c3e50;
`;

const StatLabel = styled.div`
  font-size: 0.9rem;
  color: #7f8c8d;
  text-transform: uppercase;
  letter-spacing: 1px;
`;

const SocialLinks = styled.div`
  display: flex;
  gap: 15px;
  margin-top: 20px;
`;

const SocialLink = styled.a`
  color: #7f8c8d;
  font-size: 1.2rem;
  transition: all 0.3s ease;

  &:hover {
    color: #3498db;
    transform: translateY(-3px);
  }
`;

const FollowButton = styled(motion.button)`
  background: linear-gradient(to right, #3498db, #38a1d6);
  color: white;
  border: none;
  padding: 12px 30px;
  border-radius: 30px;
  cursor: pointer;
  font-weight: bold;
  font-size: 1rem;
  box-shadow: 0 4px 15px rgba(52, 152, 219, 0.3);
  position: relative;
  overflow: hidden;
  margin-top: 20px;
  z-index: 1; /* Add this to ensure text stays above the pseudo-element */

  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(to right, #38a1d6, #3498db);
    opacity: 0;
    transition: opacity 0.3s;
    z-index: -1; /* This ensures the gradient stays behind the text */
  }

  &:hover {
    color: white; /* Explicitly set text color on hover */
  }

  &:hover::after {
    opacity: 1;
  }
`;

const ArticlesContainer = styled.div`
  margin-top: 40px;
`;

const ArticlesTitle = styled.h2`
  font-size: 1.8rem;
  color: #2c3e50;
  margin-bottom: 30px;
  position: relative;
  display: inline-block;

  &::after {
    content: '';
    position: absolute;
    bottom: -10px;
    left: 0;
    width: 50px;
    height: 3px;
    background: linear-gradient(to right, #3498db, #38a1d6);
    border-radius: 3px;
  }
`;

const ArticleCard = styled(motion.div)`
  background: white;
  border-radius: 15px;
  padding: 25px;
  margin-bottom: 25px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
  border-left: 4px solid transparent;

  &:hover {
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
    border-left-color: #3498db;
    transform: translateY(-5px);
  }
`;

const ArticleTitle = styled.h3`
  margin: 0 0 15px 0;
  color: #2c3e50;
  font-size: 1.4rem;
`;

const ArticleExcerpt = styled.p`
  color: #7f8c8d;
  margin: 15px 0;
  line-height: 1.7;
`;

const ArticleMeta = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 15px 0;
  font-size: 0.9rem;
  color: #95a5a6;
`;

const CategoryBadge = styled.span`
  background: ${function(props) { 
    return props.category === 'Technology' ? '#e1f5fe' : 
      props.category === 'Travel' ? '#e8f5e9' : 
      props.category === 'Photography' ? '#f3e5f5' : '#fff3e0';
  }};
  color: ${function(props) { 
    return props.category === 'Technology' ? '#0288d1' : 
      props.category === 'Travel' ? '#388e3c' : 
      props.category === 'Photography' ? '#8e24aa' : '#f57c00';
  }};
  padding: 5px 10px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
`;

const ReactionsSection = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid #ecf0f1;
`;

const Reactions = styled.div`
  display: flex;
  gap: 10px;
`;

const ReactionButton = styled(motion.button)`
  background: none;
  border: none;
  font-size: 1.3rem;
  cursor: pointer;
  padding: 8px;
  position: relative;

  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%) scaleX(0);
    width: 30px;
    height: 3px;
    background: #3498db;
    border-radius: 3px;
    transition: transform 0.3s;
  }

  &:hover::after {
    transform: translateX(-50%) scaleX(1);
  }

  &.active {
    &::after {
      transform: translateX(-50%) scaleX(1);
      background: #e74c3c;
    }
  }
`;

const CommentCount = styled.span`
  color: #95a5a6;
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  gap: 5px;

  &::before {
    content: '💬';
  }
`;

const Pagination = styled.div`
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-top: 50px;
`;

const PageButton = styled(motion.button)`
  padding: 10px 15px;
  border: 1px solid #ecf0f1;
  background: white;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 500;
  color: #7f8c8d;
  min-width: 40px;
  position: relative;
  overflow: hidden;

  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(to right, #3498db, #38a1d6);
    opacity: 0;
    transition: opacity 0.3s;
  }

  &:hover:not(.active):not(:disabled) {
    color: #3498db;
    border-color: #3498db;
  }

  &.active {
    color: white;

    &::after {
      opacity: 1;
    }
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

function AuthorPage() {
  const { authorId } = useParams();
  const author = authors[authorId] || authors['john-doe'];
  const [selectedReaction, setSelectedReaction] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [isFollowing, setIsFollowing] = useState(false);
  
  const allArticles = generateDummyArticles(authorId);
  const articlesPerPage = 5;
  const totalPages = Math.ceil(allArticles.length / articlesPerPage);
  
  const indexOfLastArticle = currentPage * articlesPerPage;
  const indexOfFirstArticle = indexOfLastArticle - articlesPerPage;
  const currentArticles = allArticles.slice(indexOfFirstArticle, indexOfLastArticle);
  
  const reactions = [
    { name: 'like', icon: '👍', label: 'Like' },
    { name: 'love', icon: '❤️', label: 'Love' },
    { name: 'laugh', icon: '😂', label: 'Laugh' },
    { name: 'surprise', icon: '😮', label: 'Surprise' },
    { name: 'sad', icon: '😢', label: 'Sad' },
  ];
  
  function handleReactionClick(reaction) {
    if (selectedReaction === reaction) {
      setSelectedReaction(null);
    } else {
      setSelectedReaction(reaction);
    }
  }
  
  function handlePageChange(page) {
    setCurrentPage(page);
    window.scrollTo({
      top: 600,
      behavior: 'smooth'
    });
  }
  
  function toggleFollow() {
    setIsFollowing(!isFollowing);
  }
  
  return React.createElement(AuthorPageContainer, null,
    React.createElement(AuthorHeader, {
      initial: { opacity: 0, y: -20 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.5 }
    },
      React.createElement(AuthorImage, {
        src: author.image,
        alt: author.name,
        initial: { scale: 0 },
        animate: { scale: 1 },
        transition: { delay: 0.2, type: 'spring', stiffness: 100 }
      }),
      React.createElement(AuthorInfo, null,
        React.createElement(AuthorName, null, author.name),
        React.createElement(AuthorBio, null, author.bio),
        
        React.createElement(AuthorStats, null,
          React.createElement(StatItem, null,
            React.createElement(StatNumber, null, author.articles),
            React.createElement(StatLabel, null, "Articles")
          ),
          React.createElement(StatItem, null,
            React.createElement(StatNumber, null, author.followers),
            React.createElement(StatLabel, null, "Followers")
          ),
          React.createElement(StatItem, null,
            React.createElement(StatNumber, null, author.following),
            React.createElement(StatLabel, null, "Following")
          )
        ),
        
        author.social && React.createElement(SocialLinks, null,
          author.social.twitter && React.createElement(SocialLink, {
            href: "https://twitter.com/" + author.social.twitter,
            target: "_blank"
          }, React.createElement("i", { className: "fab fa-twitter" })),
          author.social.github && React.createElement(SocialLink, {
            href: "https://github.com/" + author.social.github,
            target: "_blank"
          }, React.createElement("i", { className: "fab fa-github" })),
          author.social.linkedin && React.createElement(SocialLink, {
            href: "https://linkedin.com/" + author.social.linkedin,
            target: "_blank"
          }, React.createElement("i", { className: "fab fa-linkedin" })),
          author.social.instagram && React.createElement(SocialLink, {
            href: "https://instagram.com/" + author.social.instagram,
            target: "_blank"
          }, React.createElement("i", { className: "fab fa-instagram" })),
          author.social.website && React.createElement(SocialLink, {
            href: "https://" + author.social.website,
            target: "_blank"
          }, React.createElement("i", { className: "fas fa-globe" }))
        ),
        
        React.createElement(FollowButton, {
          onClick: toggleFollow,
          whileHover: { scale: 1.05 },
          whileTap: { scale: 0.95 }
        }, isFollowing ? 'Following' : 'Follow')
      )
    ),
    
    React.createElement(ArticlesContainer, null,
      React.createElement(ArticlesTitle, null, "Latest Articles"),
      
      React.createElement(AnimatePresence, null,
        currentArticles.map(function(article, index) {
          return React.createElement(ArticleCard, {
            key: article.id,
            initial: { opacity: 0, y: 20 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: index * 0.1 },
            exit: { opacity: 0 },
            layout: true
          },
            React.createElement(ArticleTitle, null, article.title),
            React.createElement(ArticleExcerpt, null, article.excerpt),
            
            React.createElement(ArticleMeta, null,
              React.createElement("div", null,
                React.createElement("span", null, article.date),
                React.createElement("span", { style: { margin: '0 10px' } }, "•"),
                React.createElement("span", null, article.readTime)
              ),
              React.createElement(CategoryBadge, { category: article.category }, article.category)
            ),
            
            React.createElement(ReactionsSection, null,
              React.createElement(Reactions, null,
                reactions.map(function(reaction) {
                  return React.createElement(ReactionButton, {
                    key: reaction.name,
                    className: selectedReaction === reaction.name ? 'active' : '',
                    onClick: function() { return handleReactionClick(reaction.name); },
                    "aria-label": reaction.label,
                    whileHover: { scale: 1.2 },
                    whileTap: { scale: 0.9 }
                  }, reaction.icon);
                })
              ),
              React.createElement(CommentCount, null, article.comments + " comments")
            )
          );
        })
      ),
      
      React.createElement(Pagination, null,
        React.createElement(PageButton, {
          onClick: function() { return handlePageChange(currentPage - 1); },
          disabled: currentPage === 1,
          whileHover: { scale: 1.1 },
          whileTap: { scale: 0.9 }
        }, "Previous"),
        
        Array.from({ length: totalPages }, function(_, i) { return i + 1; }).map(function(page) {
          return React.createElement(PageButton, {
            key: page,
            onClick: function() { return handlePageChange(page); },
            className: currentPage === page ? 'active' : '',
            whileHover: { scale: 1.1 },
            whileTap: { scale: 0.9 }
          }, page);
        }),
        
        React.createElement(PageButton, {
          onClick: function() { return handlePageChange(currentPage + 1); },
          disabled: currentPage === totalPages,
          whileHover: { scale: 1.1 },
          whileTap: { scale: 0.9 }
        }, "Next")
      )
    )
  );
}

export default AuthorPage;