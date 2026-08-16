import { useState, useEffect, useRef } from 'react';
import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';
import { Select } from 'src/ui/select';
import { RadioGroup } from 'src/ui/radio-group';
import { Separator } from 'src/ui/separator';
import {
    fontFamilyOptions,
    fontSizeOptions,
    fontColors,
    backgroundColors,
    contentWidthArr,
    ArticleStateType,
    OptionType,
    defaultArticleState,
} from 'src/constants/articleProps';

import styles from './ArticleParamsForm.module.scss';
import clsx from 'clsx';

type ArticleParamsFormProps = {
    onApply: (newState: ArticleStateType) => void;
};

export const ArticleParamsForm = ({ onApply }: ArticleParamsFormProps) => {
    const [isOpen, setIsOpen] = useState(false);
    
    // Храним черновик настроек формы локально. По умолчанию — дефолтные значения.
    const [formState, setFormState] = useState<ArticleStateType>(defaultArticleState);

    const rootRef = useRef<HTMLDivElement>(null);

    // 1. Открытие/Закрытие сайдбара по клику на стрелку
    const toggleForm = () => setIsOpen((prev) => !prev);

    // 2. Закрытие сайдбара по клику снаружи
    useEffect(() => {
        if (!isOpen) return; // Ранняя проверка: если сайдбар закрыт, эффект не выполняется

        const handleClickOutside = (event: MouseEvent) => {
            // Проверяем, был ли клик внутри сайдбара или на кнопке-стрелке
            if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        // Вешаем обработчик на документ
        document.addEventListener('mousedown', handleClickOutside);

        // Удаляем обработчик при размонтировании или закрытии сайдбара
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isOpen]);


    const updateField = (field: keyof ArticleStateType, value: OptionType) => {
        setFormState((prev) => ({ ...prev, [field]: value }));
    };

    // 3. Обработчик нативного события submit формы
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault(); // Предотвращаем перезагрузку страницы
        onApply(formState);  // Применяем черновик
        setIsOpen(false);    // Закрываем сайдбар
    };

    // 4. Обработчик нативного события reset формы
    const handleReset = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault(); // На всякий случай
        // Сбрасываем локальный черновик до дефолтных значений
        setFormState(defaultArticleState);
        onApply(defaultArticleState); // Применяем дефолтные значения к странице
        setIsOpen(false);
    };

    return (
        <>
            <ArrowButton isOpen={isOpen} onClick={toggleForm} />
            <aside 
                ref={rootRef}
                className={clsx(styles.container, { [styles.container_open]: isOpen })} // Используем clsx
            >
                {/* Вешаем обработчики на onSubmit и onReset самой формы */}
                <form className={styles.form} onSubmit={handleSubmit} onReset={handleReset}>
                    <Select
                        title='Шрифт'
                        selected={formState.fontFamilyOption}
                        options={fontFamilyOptions}
                        onChange={(option) => updateField('fontFamilyOption', option)}
                    />
                    <Separator />
                    <RadioGroup
                        title='Размер шрифта'
                        name='font-size'
                        options={fontSizeOptions}
                        selected={formState.fontSizeOption}
                        onChange={(option) => updateField('fontSizeOption', option)}
                    />
                    <Separator />
                    <Select
                        title='Цвет шрифта'
                        selected={formState.fontColor}
                        options={fontColors}
                        onChange={(option) => updateField('fontColor', option)}
                    />
                    <Separator />
                    <Select
                        title='Цвет фона'
                        selected={formState.backgroundColor}
                        options={backgroundColors}
                        onChange={(option) => updateField('backgroundColor', option)}
                    />
                    <Separator />
                    <RadioGroup
                        title='Ширина контента'
                        name='content-width'
                        options={contentWidthArr}
                        selected={formState.contentWidth}
                        onChange={(option) => updateField('contentWidth', option)}
                    />
                    <div className={styles.bottomContainer}>
                        {/* Кнопки теперь только инициируют нативные события формы, логика в обработчиках выше */}
                        <Button title='Сбросить' htmlType='reset' type='clear' />
                        <Button title='Применить' htmlType='submit' type='apply' />
                    </div>
                </form>
            </aside>
        </>
    );
};