import { graphql } from 'gql';

export const coursePurchaseMutation = graphql(`
  mutation StripePayment($stripeInputArgs: StripeInputArgs!) {
    stripePayment(stripeInputArgs: $stripeInputArgs) {
      checkoutUrl
    }
  }
`);
