/**
 * Public demo accounts published on the saucedemo.com login page.
 * These are not secrets: every account shares the same demo password.
 */
const DEMO_PASSWORD = 'secret_sauce';

export const users = {
  standard: { username: 'standard_user', password: DEMO_PASSWORD },
  lockedOut: { username: 'locked_out_user', password: DEMO_PASSWORD },
  problem: { username: 'problem_user', password: DEMO_PASSWORD },
  performanceGlitch: { username: 'performance_glitch_user', password: DEMO_PASSWORD },
} as const;

export type User = (typeof users)[keyof typeof users];

export const checkoutCustomer = {
  firstName: 'Ana',
  lastName: 'Petrovska',
  postalCode: '1000',
} as const;
