import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  Section,
  Text,
  Button,
  Font,
  Row,
  Link,
  Hr,
} from "@react-email/components";
import * as React from "react";

interface VerificationEmailProps {
  username: string;
  otp: string;
}

export default function VerificationEmail({
  username,
  otp,
}: VerificationEmailProps) {
  return (
    <Html lang="en" dir="ltr">
      <Head>
        <title>Verification Code</title>
        <Font
          fontFamily="Roboto"
          fallbackFontFamily="Verdana"
          webFont={{
            url: "https://fonts.gstatic.com/s/roboto/v27/KFOmCnqEu92Fr1Mu4mxKKTU1Kg.woff2",
            format: "woff2",
          }}
          fontWeight={400}
          fontStyle="normal"
        />
      </Head>
      <Preview>Here&apos;s your verification code: {otp}</Preview>
      <Body style={main}>
        <Container style={container}>
          <Section style={logoSection}>
             <Heading style={h1}>True Feedback</Heading>
          </Section>
          
          <Section style={section}>
            <Text style={text}>
              Hi <strong>{username}</strong>,
            </Text>
            <Text style={text}>
              Thank you for registering. Please use the following verification
              code to complete your registration:
            </Text>

            <Section style={codeBox}>
              <Text style={codeText}>{otp}</Text>
            </Section>

            <Text style={text}>
              If you did not request this code, please ignore this email.
            </Text>
          </Section>
          
          <Hr style={hr} />
          
          <Section style={footer}>
             <Text style={footerText}>
              &copy; {new Date().getFullYear()} True Feedback. All rights reserved.
            </Text>
             <Link href="https://truefeedback.vercel.app" style={link}>
              Visit our website
            </Link>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

const main = {
  backgroundColor: "#f6f9fc",
  fontFamily:
    '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Ubuntu,sans-serif',
  padding: "20px 0",
};

const container = {
  backgroundColor: "#ffffff",
  margin: "0 auto",
  padding: "40px 20px",
  borderRadius: "10px",
  boxShadow: "0 4px 6px rgba(0, 0, 0, 0.05)",
  maxWidth: "600px",
};

const logoSection = {
  textAlign: "center" as const,
  marginBottom: "30px",
};

const h1 = {
  color: "#1a1a1a",
  fontSize: "24px",
  fontWeight: "700",
  lineHeight: "1.3",
  margin: "0",
};

const section = {
  marginBottom: "30px",
};

const text = {
  color: "#525f7f",
  fontSize: "16px",
  lineHeight: "24px",
  margin: "0 0 16px",
};

const codeBox = {
  backgroundColor: "#f0f0f0",
  borderRadius: "8px",
  padding: "16px",
  textAlign: "center" as const,
  margin: "24px 0",
  letterSpacing: "8px",
};

const codeText = {
  color: "#1a1a1a",
  fontSize: "32px",
  fontWeight: "700",
  letterSpacing: "8px",
  margin: "0",
  fontFamily: "monospace",
};

const hr = {
  borderColor: "#e6ebf1",
  margin: "20px 0",
};

const footer = {
  textAlign: "center" as const,
};

const footerText = {
  color: "#8898aa",
  fontSize: "12px",
  marginBottom: "10px",
};

const link = {
  color: "#556cd6",
  fontSize: "14px",
  textDecoration: "underline",
};