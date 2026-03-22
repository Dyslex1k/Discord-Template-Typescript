import { describe, it, expect, vi, beforeEach } from 'vitest'
import { ping } from '../../src/commands/ping'

// Mock the interaction
const mockReply = vi.fn()
const mockInteraction = {
  reply: mockReply,
  client: {
    ws: {
      ping: 50
    }
  }
} as any

describe('ping command', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should reply with latency', async () => {
    await ping.execute(mockInteraction)

    expect(mockReply).toHaveBeenCalledWith('Pong! Latency: 50ms')
  })
})