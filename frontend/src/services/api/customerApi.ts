import { customerProfileMock, churnPredictionMock, customerSegmentMock } from '../../mocks/customers'

export type ChurnRequest = {
  accountTenure: number
  averageMonthlyBalance: number
  numberOfProducts: number
  monthlyTransactionCount: number
  mobileAppLogins: number
  complaintsLast90Days: number
  monthsSinceLastTransaction: number
  creditCardUsage: number
}

export function getCustomerProfile(customerId: string) {
  return Promise.resolve({
    data: {
      ...customerProfileMock,
      customerId,
    },
  })
}

export function predictChurn(_payload: ChurnRequest) {
  void _payload
  return Promise.resolve({ data: churnPredictionMock })
}

export function getSegmentation() {
  return Promise.resolve({ data: customerSegmentMock })
}
