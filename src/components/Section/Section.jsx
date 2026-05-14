import { StyledSection , StyledTitle } from "./Section.styled"
export const Section = ({title , children}) => {
    return (
      <StyledSection>
        {title && <StyledTitle>{title}</StyledTitle>}
        {children}
      </StyledSection>
    );
}