import React from 'react';

import { Link } from 'react-router-dom';

import { StyledArticleCard } from './ArticleCard.styled';

import { PrismicImage, PrismicRichText } from '@prismicio/react';

const ArticleCard = ({ article }) => {
  const options = {
    heading1: ({ children }) => <h3 className="card__title">{children}</h3>,
    paragraph: ({ children }) => <p className="card__desc">{children}</p>,
  };

  return (
    <StyledArticleCard className="card">
      <PrismicRichText field={article?.data.title} components={options} />
      <PrismicRichText field={article?.data.intro} components={options} />
      <Link className="card__link" to={`/${article?.uid}`}>
        Link
      </Link>
      <PrismicImage field={article?.data.image} className="card__image" />
    </StyledArticleCard>
  );
};

export default ArticleCard;
