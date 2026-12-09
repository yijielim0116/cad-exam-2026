/* eslint-disable import/extensions, import/no-absolute-path */
import { SNSHandler } from "aws-lambda";
import { PutCommand } from "@aws-sdk/lib-dynamodb";
import { DBEventItem, Event  } from "../shared/types";
import { createDDbDocClient } from "../shared/db";

const ddbDocClient = createDDbDocClient();

export const handler: SNSHandler = async (event) => {
  console.log("Event ", JSON.stringify(event));
  for (const record of event.Records) {
    const message: Event = JSON.parse(record.Sns.Message); // Parse SNS message
    await ddbDocClient.send(
      new PutCommand({
        TableName: process.env.TABLE_NAME,
        Item: {
          id: message.id,
          title: message.title,
          capacity: message.capacity,
          ticketPrice: message.ticketPrice,
          venueType: record.Sns.MessageAttributes.venue_type.Value.toString(),
          eventType: record.Sns.MessageAttributes.event_type.Value.toString(),
        },
      })
    );
  }
};
