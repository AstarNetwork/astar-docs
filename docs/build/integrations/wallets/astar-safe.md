---
sidebar_position: 1
description: "Create and manage a multisig Safe on Astar Network with Protofire Multisig: add owners, set a threshold, then send, confirm and execute transactions."
---

# Astar Safe (Protofire Multisig)

Astar Safe lets you create a multisig account on Astar Network: a smart contract wallet controlled by several owners, where a set number of them (the threshold) must confirm each transaction before it is executed. It is built on the Safe smart contracts (formerly Gnosis Safe).

Safe support for Astar Network is provided by Protofire through the [Protofire Multisig] interface. The previous address, `safe.astar.network`, redirects there.

:::info
Astar Safe is available on Astar Network (mainnet).
:::

## Create a Safe

1. Go to [Protofire Multisig] and select **Astar** as the network.
2. Click **Connect wallet** and connect an EVM wallet such as MetaMask. If Astar Network is not in your wallet yet, approve adding it and switch to it.
3. Give your Safe a name, for example `my-astar-safe`. The name is stored only in your browser.
4. Add the owners' addresses and set the threshold, the number of owners required to confirm a transaction. For example, with three owners and a threshold of 2, any 2 of the 3 owners can approve a transaction.
5. Review the details, click **Create** and confirm the transaction in your wallet. The deployment fee is paid in ASTR.

:::tip
Avoid creating a Safe with a single owner or a threshold of 1: one lost or compromised key would then be enough to lose control of the funds.
:::

## Send and Receive Assets

### Receive Assets

Copy your Safe address from the top of the left-hand menu and send ASTR or other tokens to it from any Astar EVM account. Only send assets on Astar Network: this Safe exists on Astar only.

### Send Assets

1. Click **New transaction** and select **Send tokens**.
2. Choose the token, the amount and the recipient, then continue.
3. Review the transaction and sign it in your wallet.

:::caution
Your wallet may ask you to sign a message instead of a transaction. This is expected: your signature is the first confirmation of the Safe transaction.
:::

## Confirm and Execute a Transaction

A new transaction waits under **Transactions** > **Queue** until enough owners have confirmed it.

1. The other owners connect to the Safe with their own wallets, open the transaction in the queue and click **Confirm**.
2. Once the threshold is reached, any owner can click **Execute** and confirm the transaction in their wallet. The owner who gives the last confirmation can confirm and execute in one step.

Executed transactions move to **Transactions** > **History**.

## Configure Safe

Under **Settings**, you can add or remove owners, change the threshold, and check the Safe's version, modules and transaction guard. Changes to owners or the threshold are Safe transactions themselves and need the usual confirmations.

## Additional Features

- **Proposers:** selected addresses can create transactions for the owners to review, without signing rights.
- **Nested Safes:** a Safe can be an owner of another Safe, to build a hierarchy of accounts.
- **Private Queue:** pending transactions stay off the public Safe transaction service; owners share them through private links until they are executed.
- **Safe setup checklist:** read-only checks of the signers and threshold, contract version, modules, transaction guard, fallback handler and account recovery.

## Smart Contract Interaction

To interact with smart contracts directly from your Safe, use the **Transaction Builder** app, available under **Apps**. See the Safe guide: [Transaction Builder](https://help.safe.global/articles/4180673514-transaction-builder).

[Protofire Multisig]: https://app.safe.protofire.io/new-safe/create?chain=astr
