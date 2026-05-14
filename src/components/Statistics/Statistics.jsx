import { Box } from "../Box";
import {
  StyledTitle,
  StyledBox,
  StyledText,
  StyledMessage,
} from "./Statistics.styled";

export const Statistics = ({
  good,
  bad,
  neutral,
  total,
  positivePercentage,
}) => {
  return (
    <Box>
      <StyledTitle>Statistics</StyledTitle>
      {total === 0 ? (
        <StyledMessage>нема нічо</StyledMessage> ) : (
        <StyledBox>
          <StyledText>Good: {good}</StyledText>
          <StyledText>Neutral: {neutral}</StyledText>
          <StyledText>Bad: {bad}</StyledText>
          <StyledText>Total: {total}</StyledText>
          <StyledText>Positive feedback: {positivePercentage}%</StyledText>
        </StyledBox>
      )}
    </Box>
  );
};
