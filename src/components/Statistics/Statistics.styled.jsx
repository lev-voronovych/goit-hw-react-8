import styled from "styled-components";

export const StyledTitle = styled.h2`
  margin: 0 0 20px;
  font-size: 24px;
  font-weight: 700;
  color: #1f2a44;
  text-align: center;
`;

export const StyledBox = styled.div`
  display: grid;
  gap: 12px;
  padding: 20px 18px;
  background: rgba(79, 106, 255, 0.06);
  border-radius: 18px;
  border: 1px solid rgba(79, 106, 255, 0.18);
`;

export const StyledText = styled.p`
  margin: 0;
  font-size: 16px;
  line-height: 1.5;
  color: #33415d;
  padding: 12px 14px;
  background: rgba(255, 255, 255, 0.85);
  border-radius: 12px;
  border: 1px solid rgba(31, 42, 68, 0.08);
  box-shadow: 0 8px 20px rgba(31, 42, 68, 0.05);
`;

export const StyledMessage = styled.p`
  font-size: 18px;
  font-weight: 500;
  color:red;
  text-align: center;
  padding: 20px;
  background: black;
  border-radius: 12px;
`;
