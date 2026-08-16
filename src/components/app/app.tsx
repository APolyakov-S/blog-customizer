import { CSSProperties, useState } from 'react';
import clsx from 'clsx';

import { Article } from '../article/Article';
import { ArticleParamsForm } from '../article-params-form/ArticleParamsForm';
import { defaultArticleState, ArticleStateType } from './../../constants/articleProps';

import styles from './app.module.scss';

export const App = () => {
    // Храним только примененное к статье состояние
    const [appliedState, setAppliedState] = useState<ArticleStateType>(defaultArticleState);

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
            {/* Передаем в форму только функцию для применения */}
            <ArticleParamsForm onApply={setAppliedState} />
            <Article />
        </main>
    );
};