import { StyledList, StyledBtn } from "./FeedbackOptions.styled";

export const FeedbackOptions = ({ options, onLeaveFeedback }) => {
  return (
    <StyledList>
      {options.map((option) => (
        <li key={option}>
          <StyledBtn onClick={() => onLeaveFeedback(option)}>
            {option}
          </StyledBtn>
        </li>
      ))}
    </StyledList>
  );
};
