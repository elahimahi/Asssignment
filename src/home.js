import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import styled, { keyframes, ThemeProvider } from 'styled-components';
import mahi from './assets/mahi.jpg';

// Define light and dark themes
const lightTheme = {
  background: '#ffffff',
  text: '#2c3e50',
  secondaryText: '#7f8c8d',
  cardBackground: '#ffffff',
  cardBorder: '#ecf0f1',
  headerBackground: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
  buttonBackground: 'linear-gradient(to right, #3498db, #38a1d6)',
  buttonHover: 'linear-gradient(to right, #38a1d6, #3498db)',
  reactionHover: '#f0f0f0',
  commentBackground: '#f8f9fa',
  replyBackground: '#f0f2f5',
  toggleBackground: '#f5f5f5',
  toggleHandle: '#ffffff',
  shadow: '0 10px 30px rgba(0, 0, 0, 0.05)',
};

const darkTheme = {
  background: '#121212',
  text: '#e0e0e0',
  secondaryText: '#b0b0b0',
  cardBackground: '#1e1e1e',
  cardBorder: '#2d2d2d',
  headerBackground: 'linear-gradient(135deg, #2c3e50 0%, #1a2a3a 100%)',
  buttonBackground: 'linear-gradient(to right, #2980b9, #2c3e50)',
  buttonHover: 'linear-gradient(to right, #2c3e50, #2980b9)',
  reactionHover: '#2d2d2d',
  commentBackground: '#2a2a2a',
  replyBackground: '#333333',
  toggleBackground: '#333333',
  toggleHandle: '#ffffff',
  shadow: '0 10px 30px rgba(0, 0, 0, 0.2)',
};

// Dummy data for the author
const authors = {
  'john-doe': {
    id: 'john-doe',
    name: 'Mu. Fazle Elahi Mahi',
    image: mahi,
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
      comments: 0, // Initialize comments to 0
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
  background-color: ${props => props.theme.background};
  color: ${props => props.theme.text};
  min-height: 100vh;
  transition: all 0.3s ease;
`;

const AuthorHeader = styled(motion.div)`
  display: flex;
  background: ${props => props.theme.headerBackground};
  border-radius: 20px;
  padding: 40px;
  margin-bottom: 40px;
  box-shadow: ${props => props.theme.shadow};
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
  color: ${props => props.theme.text};
  font-weight: 700;
  background: linear-gradient(to right, ${props => props.theme.text}, #4ca1af);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
`;

const AuthorBio = styled.p`
  color: ${props => props.theme.secondaryText};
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
  color: ${props => props.theme.text};
`;

const StatLabel = styled.div`
  font-size: 0.9rem;
  color: ${props => props.theme.secondaryText};
  text-transform: uppercase;
  letter-spacing: 1px;
`;

const SocialLinks = styled.div`
  display: flex;
  gap: 15px;
  margin-top: 20px;
`;

const SocialLink = styled.a`
  color: ${props => props.theme.secondaryText};
  font-size: 1.2rem;
  transition: all 0.3s ease;

  &:hover {
    color: #3498db;
    transform: translateY(-3px);
  }
`;

const FollowButton = styled(motion.button)`
  background: ${props => props.theme.buttonBackground};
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
  z-index: 1;

  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: ${props => props.theme.buttonHover};
    opacity: 0;
    transition: opacity 0.3s;
    z-index: -1;
  }

  &:hover {
    color: white;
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
  color: ${props => props.theme.text};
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
  background: ${props => props.theme.cardBackground};
  border-radius: 15px;
  padding: 25px;
  margin-bottom: 25px;
  box-shadow: ${props => props.theme.shadow};
  transition: all 0.3s ease;
  border-left: 4px solid transparent;
  border: 1px solid ${props => props.theme.cardBorder};

  &:hover {
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
    border-left-color: #3498db;
    transform: translateY(-5px);
  }
`;

const ArticleTitle = styled.h3`
  margin: 0 0 15px 0;
  color: ${props => props.theme.text};
  font-size: 1.4rem;
`;

const ArticleExcerpt = styled.p`
  color: ${props => props.theme.secondaryText};
  margin: 15px 0;
  line-height: 1.7;
`;

const ArticleMeta = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 15px 0;
  font-size: 0.9rem;
  color: ${props => props.theme.secondaryText};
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
  border-top: 1px solid ${props => props.theme.cardBorder};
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
  color: ${props => props.theme.text};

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

const Pagination = styled.div`
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-top: 50px;
`;

const PageButton = styled(motion.button)`
  padding: 10px 15px;
  border: 1px solid ${props => props.theme.cardBorder};
  background: ${props => props.theme.cardBackground};
  border-radius: 8px;
  cursor: pointer;
  font-weight: 500;
  color: ${props => props.theme.text};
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
    background: ${props => props.theme.buttonBackground};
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

const CommentSection = styled(motion.div)`
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid ${props => props.theme.cardBorder};
`;

const CommentForm = styled.form`
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
  align-items: center;
`;

const CommentInput = styled.input`
  flex: 1;
  padding: 12px 15px;
  border: 1px solid ${props => props.theme.cardBorder};
  border-radius: 20px;
  font-size: 0.9rem;
  outline: none;
  transition: all 0.3s;
  background-color: ${props => props.theme.cardBackground};
  color: ${props => props.theme.text};

  &:focus {
    border-color: #3498db;
    box-shadow: 0 0 0 2px rgba(52, 152, 219, 0.2);
  }
`;

const CommentSubmit = styled.button`
  background: #3498db;
  color: white;
  border: none;
  padding: 0 20px;
  border-radius: 20px;
  cursor: pointer;
  transition: all 0.3s;
  height: 40px;

  &:hover {
    background: #2980b9;
  }
`;

const CommentList = styled.div`
  margin-top: 15px;
`;

const CommentItem = styled.div`
  background: ${props => props.isReply ? props.theme.replyBackground : props.theme.commentBackground};
  padding: 12px 15px;
  border-radius: 15px;
  margin-bottom: 10px;
  font-size: 0.9rem;
  position: relative;
  margin-left: ${props => props.isReply ? '20px' : '0'};
  box-shadow: 0 1px 3px rgba(0,0,0,0.1);
`;

const CommentAuthorSection = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 8px;
`;

const CommentAuthorImage = styled.img`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  object-fit: cover;
`;

const CommentAuthor = styled.div`
  font-weight: bold;
  color: ${props => props.theme.text};
`;

const CommentText = styled.div`
  color: ${props => props.theme.text};
  margin-left: 42px; // Align with author name
`;

const CommentReactions = styled.div`
  display: flex;
  gap: 5px;
  margin-top: 8px;
  margin-left: 42px; // Align with author name
`;

const CommentReactionButton = styled(motion.button)`
  background: none;
  border: none;
  font-size: 0.9rem;
  cursor: pointer;
  padding: 2px 5px;
  border-radius: 4px;
  transition: all 0.2s;
  color: ${props => props.theme.text};
  
  &:hover {
    background: ${props => props.theme.reactionHover};
  }
  
  &.active {
    color: #3498db;
    font-weight: bold;
  }
`;

const CommentReactionCount = styled.span`
  font-size: 0.7rem;
  color: ${props => props.theme.secondaryText};
  margin-left: 2px;
`;

const CommentToggle = styled.div`
  display: flex;
  align-items: center;
  gap: 5px;
  cursor: pointer;
  color: ${props => props.theme.secondaryText};
  font-size: 0.9rem;

  &:hover {
    color: #3498db;
  }
`;

const ReplyForm = styled(CommentForm)`
  margin-left: 42px;
  margin-top: 10px;
`;

const RepliesContainer = styled.div`
  margin-left: 42px;
  margin-top: 10px;
`;

const ThemeToggleContainer = styled.div`
  position: fixed;
  bottom: 30px;
  right: 30px;
  z-index: 100;
`;

const ToggleButton = styled.button`
  background: ${props => props.darkMode 
    ? 'linear-gradient(to right, #4b6cb7, #182848)' 
    : 'linear-gradient(to right, #f46b45, #eea849)'};
  border: none;
  width: 60px;
  height: 30px;
  border-radius: 15px;
  display: flex;
  align-items: center;
  justify-content: ${props => props.darkMode ? 'flex-end' : 'flex-start'};
  padding: 0 5px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: ${props => props.darkMode 
      ? 'linear-gradient(to right, rgba(0,0,0,0.1), rgba(0,0,0,0.2))' 
      : 'linear-gradient(to right, rgba(255,255,255,0.2), rgba(255,255,255,0.1))'};
  }
`;

const ToggleHandle = styled.div`
  width: 24px;
  height: 24px;
  background: ${props => props.darkMode ? '#f5f5f5' : '#ffeb3b'};
  border-radius: 50%;
  transition: all 0.3s ease;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  color: ${props => props.darkMode ? '#182848' : '#f46b45'};
  
  &::after {
    content: '${props => props.darkMode ? '🌙' : '☀️'}';
    position: absolute;
  }
`;

function AuthorPage() {
  const { authorId } = useParams();
  const [author, setAuthor] = useState(authors[authorId] || authors['john-doe']);
  const [articleReactions, setArticleReactions] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const [isFollowing, setIsFollowing] = useState(false);
  const [comments, setComments] = useState({});
  const [newComment, setNewComment] = useState('');
  const [replyingTo, setReplyingTo] = useState(null);
  const [replyText, setReplyText] = useState('');
  const [darkMode, setDarkMode] = useState(false);
  
  // Current user data
  const [currentUser] = useState({
    id: 'current-user',
    name: 'Sahi',
    image: 'https://randomuser.me/api/portraits/men/1.jpg', // Replace with your image
  });
  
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
  
  // Check for saved theme preference
  useEffect(() => {
    const savedTheme = localStorage.getItem('darkMode');
    if (savedTheme !== null) {
      setDarkMode(savedTheme === 'true');
    } else {
      // Check for system preference
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      setDarkMode(prefersDark);
    }
  }, []);

  // Save theme preference
  useEffect(() => {
    localStorage.setItem('darkMode', darkMode);
  }, [darkMode]);

  function toggleDarkMode() {
    setDarkMode(!darkMode);
  }
  
  function handleReactionClick(articleId, reaction) {
    setArticleReactions(prev => {
      if (prev[articleId] === reaction) {
        const newReactions = {...prev};
        delete newReactions[articleId];
        return newReactions;
      } else {
        return {...prev, [articleId]: reaction};
      }
    });
  }
  
  function handlePageChange(page) {
    setCurrentPage(page);
    window.scrollTo({
      top: 600,
      behavior: 'smooth'
    });
  }
  
  function toggleFollow() {
    setAuthor(prevAuthor => ({
      ...prevAuthor,
      followers: isFollowing ? prevAuthor.followers - 1 : prevAuthor.followers + 1
    }));
    setIsFollowing(!isFollowing);
  }

  function handleCommentSubmit(e, articleId) {
    e.preventDefault();
    if (newComment.trim()) {
      setComments(prev => ({
        ...prev,
        [articleId]: {
          ...prev[articleId],
          comments: [
            ...(prev[articleId]?.comments || []),
            {
              id: Date.now(),
              author: currentUser.name,
              authorImage: currentUser.image,
              text: newComment,
              timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              reactions: reactions.reduce((acc, reaction) => {
                acc[reaction.name] = { count: 0, active: false };
                return acc;
              }, {}),
              replies: []
            }
          ],
          showComments: true
        }
      }));
      setNewComment('');
    }
  }

  function toggleComments(articleId) {
    setComments(prev => ({
      ...prev,
      [articleId]: {
        ...prev[articleId],
        showComments: !prev[articleId]?.showComments
      }
    }));
  }

  function handleCommentReaction(articleId, commentId, reaction) {
    setComments(prev => {
      const articleComments = prev[articleId]?.comments || [];
      const updatedComments = articleComments.map(comment => {
        if (comment.id === commentId) {
          const reactionNames = Object.keys(comment.reactions || {});
          
          const updatedReactions = reactionNames.reduce((acc, r) => {
            const currentReaction = comment.reactions?.[r] || { count: 0, active: false };
            
            if (r === reaction) {
              acc[r] = {
                count: currentReaction.active ? currentReaction.count - 1 : currentReaction.count + 1,
                active: !currentReaction.active
              };
            } else {
              acc[r] = {
                count: currentReaction.active ? currentReaction.count - 1 : currentReaction.count,
                active: false
              };
            }
            return acc;
          }, {});
          
          return {
            ...comment,
            reactions: updatedReactions
          };
        }
        return comment;
      });
      
      return {
        ...prev,
        [articleId]: {
          ...prev[articleId],
          comments: updatedComments
        }
      };
    });
  }

  function handleReplySubmit(e, articleId, commentId) {
    e.preventDefault();
    if (replyText.trim()) {
      setComments(prev => {
        const articleComments = prev[articleId]?.comments || [];
        const updatedComments = articleComments.map(comment => {
          if (comment.id === commentId) {
            return {
              ...comment,
              replies: [
                ...comment.replies,
                {
                  id: Date.now(),
                  author: currentUser.name,
                  authorImage: currentUser.image,
                  text: replyText,
                  timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                  reactions: reactions.reduce((acc, reaction) => {
                    acc[reaction.name] = { count: 0, active: false };
                    return acc;
                  }, {})
                }
              ]
            };
          }
          return comment;
        });
        
        return {
          ...prev,
          [articleId]: {
            ...prev[articleId],
            comments: updatedComments
          }
        };
      });
      setReplyText('');
      setReplyingTo(null);
    }
  }

  function handleReplyReaction(articleId, commentId, replyId, reaction) {
    setComments(prev => {
      const articleComments = prev[articleId]?.comments || [];
      const updatedComments = articleComments.map(comment => {
        if (comment.id === commentId) {
          const updatedReplies = comment.replies.map(reply => {
            if (reply.id === replyId) {
              const reactionNames = Object.keys(reply.reactions || {});
              
              const updatedReactions = reactionNames.reduce((acc, r) => {
                const currentReaction = reply.reactions?.[r] || { count: 0, active: false };
                
                if (r === reaction) {
                  acc[r] = {
                    count: currentReaction.active ? currentReaction.count - 1 : currentReaction.count + 1,
                    active: !currentReaction.active
                  };
                } else {
                  acc[r] = {
                    count: currentReaction.active ? currentReaction.count - 1 : currentReaction.count,
                    active: false
                  };
                }
                return acc;
              }, {});
              
              return {
                ...reply,
                reactions: updatedReactions
              };
            }
            return reply;
          });
          
          return {
            ...comment,
            replies: updatedReplies
          };
        }
        return comment;
      });
      
      return {
        ...prev,
        [articleId]: {
          ...prev[articleId],
          comments: updatedComments
        }
      };
    });
  }
  
  return (
    <ThemeProvider theme={darkMode ? darkTheme : lightTheme}>
      <AuthorPageContainer>
        <ThemeToggleContainer>
          <ToggleButton darkMode={darkMode} onClick={toggleDarkMode}>
            <ToggleHandle darkMode={darkMode} />
          </ToggleButton>
        </ThemeToggleContainer>
        
        <AuthorHeader
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <AuthorImage
            src={author.image}
            alt={author.name}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 100 }}
          />
          <AuthorInfo>
            <AuthorName>{author.name}</AuthorName>
            <AuthorBio>{author.bio}</AuthorBio>
            
            <AuthorStats>
              <StatItem>
                <StatNumber>{author.articles}</StatNumber>
                <StatLabel>Articles</StatLabel>
              </StatItem>
              <StatItem>
                <StatNumber>{author.followers}</StatNumber>
                <StatLabel>Followers</StatLabel>
              </StatItem>
              <StatItem>
                <StatNumber>{author.following}</StatNumber>
                <StatLabel>Following</StatLabel>
              </StatItem>
            </AuthorStats>
            
            {author.social && (
              <SocialLinks>
                {author.social.twitter && (
                  <SocialLink href={`https://twitter.com/${author.social.twitter}`} target="_blank">
                    <i className="fab fa-twitter"></i>
                  </SocialLink>
                )}
                {author.social.github && (
                  <SocialLink href={`https://github.com/${author.social.github}`} target="_blank">
                    <i className="fab fa-github"></i>
                  </SocialLink>
                )}
                {author.social.linkedin && (
                  <SocialLink href={`https://linkedin.com/${author.social.linkedin}`} target="_blank">
                    <i className="fab fa-linkedin"></i>
                  </SocialLink>
                )}
                {author.social.instagram && (
                  <SocialLink href={`https://instagram.com/${author.social.instagram}`} target="_blank">
                    <i className="fab fa-instagram"></i>
                  </SocialLink>
                )}
                {author.social.website && (
                  <SocialLink href={`https://${author.social.website}`} target="_blank">
                    <i className="fas fa-globe"></i>
                  </SocialLink>
                )}
              </SocialLinks>
            )}
            
            <FollowButton
              onClick={toggleFollow}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {isFollowing ? 'Following' : 'Follow'}
            </FollowButton>
          </AuthorInfo>
        </AuthorHeader>
        
        <ArticlesContainer>
          <ArticlesTitle>Latest Articles</ArticlesTitle>
          
          <AnimatePresence>
            {currentArticles.map((article, index) => (
              <ArticleCard
                key={article.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                exit={{ opacity: 0 }}
                layout
              >
                <ArticleTitle>{article.title}</ArticleTitle>
                <ArticleExcerpt>{article.excerpt}</ArticleExcerpt>
                
                <ArticleMeta>
                  <div>
                    <span>{article.date}</span>
                    <span style={{ margin: '0 10px' }}>•</span>
                    <span>{article.readTime}</span>
                  </div>
                  <CategoryBadge category={article.category}>{article.category}</CategoryBadge>
                </ArticleMeta>
                
                <ReactionsSection>
                  <Reactions>
                    {reactions.map(reaction => (
                      <ReactionButton
                        key={reaction.name}
                        className={articleReactions[article.id] === reaction.name ? 'active' : ''}
                        onClick={() => handleReactionClick(article.id, reaction.name)}
                        aria-label={reaction.label}
                        whileHover={{ scale: 1.2 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        {reaction.icon}
                      </ReactionButton>
                    ))}
                  </Reactions>
                  <CommentToggle onClick={() => toggleComments(article.id)}>
                    <span style={{ fontSize: '1.3rem' }}>💬</span>
                    <span>
                      {(comments[article.id]?.comments?.length || 0) + article.comments} comments
                    </span>
                  </CommentToggle>
                </ReactionsSection>

                {comments[article.id]?.showComments && (
                  <CommentSection
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <CommentForm onSubmit={(e) => handleCommentSubmit(e, article.id)}>
                      <CommentAuthorImage 
                        src={currentUser.image} 
                        alt={currentUser.name}
                      />
                      <CommentInput
                        type="text"
                        placeholder="Write a comment..."
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                      />
                      <CommentSubmit type="submit">Post</CommentSubmit>
                    </CommentForm>
                    
                    <CommentList>
                      {comments[article.id]?.comments?.map(comment => (
                        <React.Fragment key={comment.id}>
                          <CommentItem>
                            <CommentAuthorSection>
                              <CommentAuthorImage 
                                src={comment.authorImage} 
                                alt={comment.author}
                              />
                              <CommentAuthor>{comment.author}</CommentAuthor>
                            </CommentAuthorSection>
                            <CommentText>{comment.text}</CommentText>
                            <div style={{ 
                              fontSize: '0.8rem', 
                              color: '#95a5a6',
                              marginLeft: '42px',
                              marginTop: '5px'
                            }}>
                              {comment.timestamp}
                            </div>
                            
                            <CommentReactions>
                              {reactions.map(reaction => (
                                <CommentReactionButton
                                  key={reaction.name}
                                  className={comment.reactions?.[reaction.name]?.active ? 'active' : ''}
                                  onClick={() => handleCommentReaction(article.id, comment.id, reaction.name)}
                                  whileHover={{ scale: 1.1 }}
                                  whileTap={{ scale: 0.9 }}
                                >
                                  {reaction.icon}
                                  {comment.reactions?.[reaction.name]?.count > 0 && (
                                    <CommentReactionCount>
                                      {comment.reactions[reaction.name].count}
                                    </CommentReactionCount>
                                  )}
                                </CommentReactionButton>
                              ))}
                              <CommentReactionButton
                                onClick={() => setReplyingTo(replyingTo === comment.id ? null : comment.id)}
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                              >
                                ↩️ Reply
                              </CommentReactionButton>
                            </CommentReactions>
                          </CommentItem>
                          
                          {replyingTo === comment.id && (
                            <ReplyForm onSubmit={(e) => handleReplySubmit(e, article.id, comment.id)}>
                              <CommentAuthorImage 
                                src={currentUser.image} 
                                alt={currentUser.name}
                              />
                              <CommentInput
                                type="text"
                                placeholder="Write a reply..."
                                value={replyText}
                                onChange={(e) => setReplyText(e.target.value)}
                              />
                              <CommentSubmit type="submit">Reply</CommentSubmit>
                            </ReplyForm>
                          )}
                          
                          {comment.replies.length > 0 && (
                            <RepliesContainer>
                              {comment.replies.map(reply => (
                                <CommentItem key={reply.id} isReply>
                                  <CommentAuthorSection>
                                    <CommentAuthorImage 
                                      src={reply.authorImage} 
                                      alt={reply.author}
                                    />
                                    <CommentAuthor>{reply.author}</CommentAuthor>
                                  </CommentAuthorSection>
                                  <CommentText>{reply.text}</CommentText>
                                  <div style={{ 
                                    fontSize: '0.8rem', 
                                    color: '#95a5a6',
                                    marginLeft: '42px',
                                    marginTop: '5px'
                                  }}>
                                    {reply.timestamp}
                                  </div>
                                  
                                  <CommentReactions>
                                    {reactions.map(reaction => (
                                      <CommentReactionButton
                                        key={reaction.name}
                                        className={reply.reactions?.[reaction.name]?.active ? 'active' : ''}
                                        onClick={() => handleReplyReaction(article.id, comment.id, reply.id, reaction.name)}
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.9 }}
                                      >
                                        {reaction.icon}
                                        {reply.reactions?.[reaction.name]?.count > 0 && (
                                          <CommentReactionCount>
                                            {reply.reactions[reaction.name].count}
                                          </CommentReactionCount>
                                        )}
                                      </CommentReactionButton>
                                    ))}
                                  </CommentReactions>
                                </CommentItem>
                              ))}
                            </RepliesContainer>
                          )}
                        </React.Fragment>
                      ))}
                    </CommentList>
                  </CommentSection>
                )}
              </ArticleCard>
            ))}
          </AnimatePresence>
          
          <Pagination>
            <PageButton
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              Previous
            </PageButton>
            
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
              <PageButton
                key={page}
                onClick={() => handlePageChange(page)}
                className={currentPage === page ? 'active' : ''}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                {page}
              </PageButton>
            ))}
            
            <PageButton
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              Next
            </PageButton>
          </Pagination>
        </ArticlesContainer>
      </AuthorPageContainer>
    </ThemeProvider>
  );
}

export default AuthorPage;