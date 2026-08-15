import { CSSProperties, useState } from 'react';
import clsx from 'clsx';

import { Article } from '../article/Article';
import { ArticleParamsForm } from '../article-params-form/ArticleParamsForm';
import {
	defaultArticleState,
	ArticleStateType,
} from './../../constants/articleProps';

import styles from './app.module.scss';

export const App = () => {
	// Состояние для примененных настроек страницы (то, что видит пользователь)
	const [appliedState, setAppliedState] =
		useState<ArticleStateType>(defaultArticleState);

	// Состояние для текущих настроек в форме (до нажатия "Применить")
	const [formState, setFormState] =
		useState<ArticleStateType>(defaultArticleState);

	// Функция для применения настроек из формы к странице
	const handleApply = (newState: ArticleStateType) => {
		setAppliedState(newState);
	};

	// Функция для сброса настроек формы до дефолтных и их применения
	const handleReset = () => {
		setFormState(defaultArticleState);
		setAppliedState(defaultArticleState);
	};

	return (
		<main
			className={clsx(styles.main)}
			style={
				{
					'--font-family': appliedState.fontFamilyOption.value,
					'--font-size': appliedState.fontSizeOption.value,
					'--font-color': appliedState.fontColor.value,
					'--container-width': appliedState.contentWidth.value,
					'--bg-color': appliedState.backgroundColor.value,
				} as CSSProperties
			}>
			<ArticleParamsForm
				currentState={formState}
				onStateChange={setFormState}
				onApply={handleApply}
				onReset={handleReset}
			/>
			<Article />
		</main>
	);
};
