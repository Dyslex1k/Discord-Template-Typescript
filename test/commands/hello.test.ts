import { describe, it, expect, vi, beforeEach } from 'vitest'
import { hello } from '../../src/commands/hello'

// Mock the interaction
const mockReply = vi.fn()
const mockInteraction = {
  reply: mockReply,
  user: {
    username: 'TestUser'
  }
} as any

describe('hello command', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should reply with hello message', async () => {
    await hello.execute(mockInteraction)

    expect(mockReply).toHaveBeenCalledWith('Hello, TestUser! 👋')
  })
})