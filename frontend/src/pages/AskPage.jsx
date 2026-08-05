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
import SendRoundedIcon from '@mui/icons-material/SendRounded'
import { useMutation } from '@tanstack/react-query'
import { askQuestion } from '../services/employees'
import PageHeader from '../components/PageHeader'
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
    <Box sx={{ maxWidth: 880 }}>
      <PageHeader
        title="Ask HR Questions"
        subtitle="Ask compensation questions in plain English. Answers use rule-based parsing against live analytics — no external AI API."
      />

      <Paper
        elevation={0}
        sx={{
          p: 2.5,
          border: '1px solid',
          borderColor: 'divider',
          borderRadius: 2.5,
          mb: 2,
          bgcolor: 'rgba(255,255,255,0.92)',
        }}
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
            endIcon={<SendRoundedIcon />}
            sx={{ minWidth: { sm: 120 }, width: { xs: '100%', sm: 'auto' }, flexShrink: 0 }}
          >
            {mutation.isPending ? 'Asking…' : 'Ask'}
          </Button>
        </Stack>

        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 2, mb: 1 }}>
          Try an example
        </Typography>
        <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
          {EXAMPLES.map((example) => (
            <Chip
              key={example}
              label={example}
              onClick={() => submit(example)}
              variant="outlined"
              clickable
              sx={{ borderRadius: 2 }}
            />
          ))}
        </Stack>
      </Paper>

      {mutation.isError ? <ErrorState message={mutation.error.message} /> : null}

      {mutation.data ? (
        <Paper
          elevation={0}
          sx={{
            p: 3,
            border: '1px solid',
            borderColor: 'divider',
            borderRadius: 2.5,
            bgcolor: 'rgba(255,255,255,0.95)',
          }}
          data-testid="ask-answer"
        >
          <Chip
            size="small"
            label={`Intent: ${mutation.data.intent}`}
            sx={{ mb: 1.5, bgcolor: 'rgba(13, 148, 136, 0.12)', color: 'primary.dark' }}
          />
          <Typography
            component="pre"
            sx={{
              whiteSpace: 'pre-wrap',
              fontFamily: 'inherit',
              m: 0,
              lineHeight: 1.7,
              fontSize: '0.98rem',
            }}
          >
            {mutation.data.answer}
          </Typography>
        </Paper>
      ) : null}
    </Box>
  )
}
