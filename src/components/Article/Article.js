import React from 'react';

import { useParams } from 'react-router-dom';

import { StyledArticle } from './Article.styled';

import usePages from '../../hooks/usePages';

import { PrismicImage, PrismicRichText } from '@prismicio/react';

const Article = () => {
  const { uid } = useParams();
  const { loading, error, data } = usePages();

  const post = data?.find((el) => {
    return el.uid === uid;
  });

  const options = {
    heading1: ({ children }) => <h1 className="article__title">{children}</h1>,
    paragraph: ({ children }) => <p className="article__desc">{children}</p>,
  };

  return loading ? (
    <div>Loading...</div>
  ) : error ? (
    <span>{error.message}</span>
  ) : (
    <StyledArticle className="article">
      <PrismicImage className="article__image" field={post?.data.image} />
      <PrismicRichText components={options} field={post?.data.title} />
      <PrismicRichText components={options} field={post?.data.intro} />
      <PrismicRichText components={options} field={post?.data.content} />
    </StyledArticle>
  );
};

export default Article;
