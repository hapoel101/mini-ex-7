const articles = require('../models/articles');

const getAllArticles = (req, res) => {
  res.json(articles.getAllArticles());
}

const getArticleById = (req, res) => {
  const article = articles.getArticleById(parseInt(req.params.id))
  if (!article)
    return res.status(404).json({ message: 'Article not found' })
  res.json(article)
}


const createArticle = (req, res) => {
  const { title, content } = req.body;
  if (!title || !content)
    return res.status(400).json({ message: 'Title and content are required' });

  const newArticle = articles.createArticle(title, content);
  res.status(201).json(newArticle);
};

const updateArticle = (req, res) => {
  const id = parseInt(req.params.id);
  const { title, content } = req.body;

  const article = articles.getArticleById(id);
  if (!article) {
    return res.status(404).json({ message: 'Article not found' });
  }

  // updates the article fields if provided
  if (title) article.title = title;
  if (content) article.content = content;

  // returns the updated article
  res.json(article);
};

const deleteArticle = (req, res) => {
  const id = parseInt(req.params.id);

  // looks for article index by id
  const index = articles.getAllArticles().findIndex(a => a.id === id);

  if (index === -1) {
    return res.status(404).json({ message: 'Article not found' });
  }

  // deletes the article from the array
  articles.getAllArticles().splice(index, 1);

  // sends a 204 No Content response
  res.status(204).end();
};

module.exports = { getArticleById, getAllArticles, createArticle, updateArticle, deleteArticle };