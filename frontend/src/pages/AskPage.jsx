import { useState } from 'react'
import {
  Box,
  Button,
  Chip,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import { useMutation } from '@tanstack/react-query'
import { askQuestion } from '../services/employees'
import { ErrorState } from '../components/LoadingState'

const EXAMPLES = [
  'What is the average salary in India?',
  'Which department spends the most on salaries?',
  'Show top 10 highest paid employees.',
  'How many employees earn above 100000?',
  'Compare salaries by country',
]

export default function AskPage() {
  const [question, setQuestion] = useState('')
  const mutation = useMutation({
    mutationFn: askQuestion,
  })

  const submit = (value = question) => {
    const trimmed = value.trim()
    if (!trimmed) return
    setQuestion(trimmed)
    mutation.mutate(trimmed)
  }

  return (
    <Box sx={{ maxWidth: 860 }}>
      <Typography variant="h4" sx={{ fontWeight: 700 }} gutterBottom>
        Ask HR Questions
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        Ask compensation questions in plain English. Answers are powered by rule-based parsing
        against live analytics — no external AI API required.
      </Typography>

      <Paper
        elevation={0}
        sx={{ p: 2.5, border: '1px solid', borderColor: 'divider', borderRadius: 2, mb: 2 }}
      >
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
          <TextField
            fullWidth
            label="Your question"
            placeholder="e.g. What is the average salary in Germany?"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') submit()
            }}
          />
          <Button
            variant="contained"
            onClick={() => submit()}
            disabled={mutation.isPending || !question.trim()}
            sx={{ minWidth: 120, textTransform: 'none' }}
          >
            {mutation.isPending ? 'Asking…' : 'Ask'}
          </Button>
        </Stack>

        <Stack direction="row" spacing={1} useFlexGap sx={{ mt: 2, flexWrap: 'wrap' }}>
          {EXAMPLES.map((example) => (
            <Chip
              key={example}
              label={example}
              onClick={() => submit(example)}
              variant="outlined"
              clickable
            />
          ))}
        </Stack>
      </Paper>

      {mutation.isError ? <ErrorState message={mutation.error.message} /> : null}

      {mutation.data ? (
        <Paper
          elevation={0}
          sx={{ p: 3, border: '1px solid', borderColor: 'divider', borderRadius: 2 }}
          data-testid="ask-answer"
        >
          <Typography variant="overline" color="text.secondary">
            Intent: {mutation.data.intent}
          </Typography>
          <Typography
            component="pre"
            sx={{
              whiteSpace: 'pre-wrap',
              fontFamily: 'inherit',
              m: 0,
              mt: 1,
              lineHeight: 1.6,
            }}
          >
            {mutation.data.answer}
          </Typography>
        </Paper>
      ) : null}
    </Box>
  )
}
