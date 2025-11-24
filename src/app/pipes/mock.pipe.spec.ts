import { MockPipe } from './mock.pipe';

describe('MockPipe', () => {
  it('create an instance', () => {
    const pipe = new MockPipe();
    expect(pipe).toBeTruthy();
  });
});
