import { useState } from 'react';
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
} from 'src/constants/articleProps';

import styles from './ArticleParamsForm.module.scss';

type ArticleParamsFormProps = {
	currentState: ArticleStateType;
	onStateChange: (newState: ArticleStateType) => void;
	onApply: (newState: ArticleStateType) => void;
	onReset: () => void;
};

export const ArticleParamsForm = ({
	currentState,
	onStateChange,
	onApply,
	onReset,
}: ArticleParamsFormProps) => {
	const [isOpen, setIsOpen] = useState(false);

	const toggleForm = () => setIsOpen(!isOpen);

	// Общая функция для обновления одного поля в состоянии формы
	const updateField = (field: keyof ArticleStateType, value: OptionType) => {
		onStateChange({ ...currentState, [field]: value });
	};

	const handleApply = () => {
		onApply(currentState);
		setIsOpen(false);
	};

	const handleReset = () => {
		onReset();
		setIsOpen(false);
	};

	return (
		<>
			<ArrowButton isOpen={isOpen} onClick={toggleForm} />
			<aside
				className={`${styles.container} ${
					isOpen ? styles.container_open : ''
				}`}>
				<form className={styles.form} onSubmit={(e) => e.preventDefault()}>
					<Select
						title='Шрифт'
						selected={currentState.fontFamilyOption}
						options={fontFamilyOptions}
						onChange={(option) => updateField('fontFamilyOption', option)}
					/>
					<Separator />
					<RadioGroup
						title='Размер шрифта'
						name='font-size'
						options={fontSizeOptions}
						selected={currentState.fontSizeOption}
						onChange={(option) => updateField('fontSizeOption', option)}
					/>
					<Separator />
					<Select
						title='Цвет шрифта'
						selected={currentState.fontColor}
						options={fontColors}
						onChange={(option) => updateField('fontColor', option)}
					/>
					<Separator />
					<Select
						title='Цвет фона'
						selected={currentState.backgroundColor}
						options={backgroundColors}
						onChange={(option) => updateField('backgroundColor', option)}
					/>
					<Separator />
					<RadioGroup
						title='Ширина контента'
						name='content-width'
						options={contentWidthArr}
						selected={currentState.contentWidth}
						onChange={(option) => updateField('contentWidth', option)}
					/>
					<div className={styles.bottomContainer}>
						<Button
							title='Сбросить'
							htmlType='reset'
							type='clear'
							onClick={handleReset}
						/>
						<Button
							title='Применить'
							htmlType='submit'
							type='apply'
							onClick={handleApply}
						/>
					</div>
				</form>
			</aside>
		</>
	);
};
