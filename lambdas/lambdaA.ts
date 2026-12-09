/* eslint-disable import/extensions, import/no-absolute-path */
import { SNSHandler } from "aws-lambda";
import { PutCommand } from "@aws-sdk/lib-dynamodb";
import { DBEventItem, Event, EventType, VenueType } from "../shared/types";
import { createDDbDocClient } from "../shared/db";

const ddbDocClient = createDDbDocClient();

export const handler: SNSHandler = async (event) => {
  console.log("Event ", JSON.stringify(event));
  for (const record of event.Records) {
    const message: Event = JSON.parse(record.Sns.Message);
    const venueType = record.Sns.MessageAttributes.venue_type.Value as VenueType;
    const eventType = record.Sns.MessageAttributes.event_type.Value as EventType;
    if (eventType === "Sport" && venueType === "Theatre") {
      throw new Error(`Invalid event ${message.id}: a Sport event cannot be held in a Theatre`);
    }
    const item: DBEventItem = {
      id: message.id,
      title: message.title,
      capacity: message.capacity,
      ticketPrice: message.ticketPrice,
      venueType,
      eventType,
    };
    await ddbDocClient.send(
      new PutCommand({
        TableName: process.env.TABLE_NAME,
        Item: item,
      })
    );
  }
};
