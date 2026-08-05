import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi, beforeEach } from 'vitest'
import AskPage from '../pages/AskPage'

vi.mock('../services/employees', () => ({
  askQuestion: vi.fn(async (question) => ({
    question,
    intent: 'avg_by_country',
    answer: 'Average salary in India is 900,000.00 across 1 employees.',
    data: { country: 'India', average_salary: 900000 },
  })),
}))

function renderAsk() {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
  })
  return render(
    <QueryClientProvider client={client}>
      <AskPage />
    </QueryClientProvider>,
  )
}

describe('AskPage', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('submits a question and shows the answer', async () => {
    const user = userEvent.setup()
    renderAsk()

    await user.type(
      screen.getByLabelText(/your question/i),
      'What is the average salary in India?',
    )
    await user.click(screen.getByRole('button', { name: /ask/i }))

    expect(await screen.findByText(/intent: avg_by_country/i)).toBeInTheDocument()
    expect(screen.getByTestId('ask-answer')).toHaveTextContent(/average salary in india/i)
  })
})
