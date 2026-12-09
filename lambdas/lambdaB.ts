import { SQSHandler } from "aws-lambda";


export const handler: SQSHandler = async (event) => {
  console.log("Event ", JSON.stringify(event));
  for (const record of event.Records) {
    const recordBody = JSON.parse(record.body);
    for (const snsRecord of recordBody.requestPayload.Records) {
      const message = JSON.parse(snsRecord.Sns.Message);
      console.log("Failed event: ", JSON.stringify(message));
      console.log("Venue type: ", snsRecord.Sns.MessageAttributes.venue_type.Value);
      console.log("Event type: ", snsRecord.Sns.MessageAttributes.event_type.Value);
    }
    console.log("Reason: ", recordBody.responsePayload.errorMessage);
  }
};
