import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { EmptyState, ErrorState } from '../components/LoadingState'

describe('state components', () => {
  it('renders empty state', () => {
    render(<EmptyState title="No employees found" description="Try filters." />)
    expect(screen.getByText('No employees found')).toBeInTheDocument()
    expect(screen.getByText('Try filters.')).toBeInTheDocument()
  })

  it('renders error state', () => {
    render(<ErrorState message="Network error" />)
    expect(screen.getByText('Network error')).toBeInTheDocument()
  })
})
