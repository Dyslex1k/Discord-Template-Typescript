import { describe, it, expect, vi, beforeEach } from 'vitest'
import ready from '../../src/events/ready'

// Mock console.log
const mockLog = vi.fn()
console.log = mockLog

// Mock the client
const mockClient = {
  user: {
    tag: 'TestBot#1234'
  }
} as any

describe('ready event', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should log ready message', () => {
    ready.execute(mockClient)

    expect(mockLog).toHaveBeenCalledWith('✅ Ready! Logged in as TestBot#1234')
  })
})